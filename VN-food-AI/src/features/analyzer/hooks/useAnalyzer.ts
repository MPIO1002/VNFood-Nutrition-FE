import { mapAnalyzeResponse } from "@/features/analyzer/mapping/analyzeMapper";
import {
  AnalyzeRequestInput,
  AnalyzeRequestSchema,
} from "@/features/analyzer/validation/analyzeSchema";
import { buildImageUploadFile } from "@/lib/upload-file";
import { useQueryClient } from "@tanstack/react-query";
import type { AxiosProgressEvent } from "axios";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { analyzerQueryKeys, useAnalyzeFoodMutation } from "./analyzer.queries";

export type AnalyzeErrorType =
  | "validation"
  | "response"
  | "network"
  | "unknown";

export type AnalyzeStage =
  | "idle"
  | "preparing"
  | "uploading"
  | "processing"
  | "finalizing"
  | "done";

export interface AnalyzeProgressState {
  stage: AnalyzeStage;
  percent: number;
  label: string;
  uploadPercent: number | null;
  elapsedSeconds: number;
  estimatedRemainingSeconds: number | null;
}

const INITIAL_PROGRESS: AnalyzeProgressState = {
  stage: "idle",
  percent: 0,
  label: "",
  uploadPercent: null,
  elapsedSeconds: 0,
  estimatedRemainingSeconds: null,
};

const DEFAULT_ANALYZE_DURATION_MS = 2500;
const MAX_UPLOAD_DIMENSION = 1280;

export class AnalyzerValidationError extends Error {
  constructor(
    message: string,
    public issues?: z.ZodIssue[],
  ) {
    super(message);
    this.name = "AnalyzerValidationError";
  }
}

export class AnalyzerResponseError extends Error {
  constructor(
    message: string,
    public issues?: z.ZodIssue[],
  ) {
    super(message);
    this.name = "AnalyzerResponseError";
  }
}

function keyOf(input: AnalyzeRequestInput): string {
  return `${input.imageUri}#${input.containerType || "none"}`;
}

async function optimizeImageForAnalysis(uri: string): Promise<string> {
  try {
    const rendered = await ImageManipulator.manipulate(uri, {
      maxWidth: MAX_UPLOAD_DIMENSION,
      maxHeight: MAX_UPLOAD_DIMENSION,
    }).renderAsync();
    const saved = await rendered.saveAsync({
      compress: 0.8,
      format: SaveFormat.JPEG,
    });
    return saved.uri || uri;
  } catch {
    return uri;
  }
}

function computeUploadRatio(event: AxiosProgressEvent): number {
  if (typeof event.progress === "number" && Number.isFinite(event.progress)) {
    return Math.min(1, Math.max(0, event.progress));
  }
  if (event.total && event.total > 0) {
    return Math.min(1, Math.max(0, event.loaded / event.total));
  }
  return 0;
}

export const useAnalyzer = () => {
  const queryClient = useQueryClient();
  const {
    mutateAsync: analyzeMutateAsync,
    isPending: isMutationPending,
    error,
    reset: mutationReset,
  } = useAnalyzeFoodMutation();
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] =
    useState<AnalyzeProgressState>(INITIAL_PROGRESS);

  const avgDurationMsRef = useRef<number>(DEFAULT_ANALYZE_DURATION_MS);
  const abortControllerRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopTimer();
      abortControllerRef.current?.abort();
    };
  }, [stopTimer]);

  const reset = useCallback(() => {
    stopTimer();
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsRunning(false);
    setProgress(INITIAL_PROGRESS);
    mutationReset();
  }, [mutationReset, stopTimer]);

  const analyze = useCallback(
    async ({
      imageUri,
      containerType,
      responseFormat,
    }: AnalyzeRequestInput) => {
      // Abort any previous in-flight analysis before starting a new one.
      stopTimer();
      abortControllerRef.current?.abort();
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      // 1) Validate input
      const parsed = AnalyzeRequestSchema.safeParse({
        imageUri,
        containerType,
        responseFormat,
      });
      if (!parsed.success) {
        throw new AnalyzerValidationError(
          parsed.error.issues[0]?.message || "Dữ liệu đầu vào không hợp lệ",
          parsed.error.issues,
        );
      }

      setIsRunning(true);
      const startedAt = Date.now();
      let currentStage: AnalyzeStage = "preparing";
      let uploadCompletedAt: number | null = null;
      let latestUploadPct: number | null = null;

      const calcTiming = (now: number) => {
        const elapsedMs = now - startedAt;
        const remainingMs = avgDurationMsRef.current - elapsedMs;
        return {
          elapsedSeconds: Number((elapsedMs / 1000).toFixed(1)),
          estimatedRemainingSeconds:
            remainingMs > 150 ? Number((remainingMs / 1000).toFixed(1)) : null,
        };
      };

      setProgress({
        stage: "preparing",
        percent: 8,
        label: "Đang tối ưu & nén ảnh...",
        uploadPercent: null,
        elapsedSeconds: 0,
        estimatedRemainingSeconds: Number(
          (avgDurationMsRef.current / 1000).toFixed(1),
        ),
      });

      timerRef.current = setInterval(() => {
        const now = Date.now();
        const timing = calcTiming(now);

        setProgress((prev) => {
          if (currentStage === "processing" && uploadCompletedAt !== null) {
            const procElapsedMs = now - uploadCompletedAt;
            const uploadTimeMs = uploadCompletedAt - startedAt;
            const expectedProcMs = Math.max(
              avgDurationMsRef.current - uploadTimeMs,
              900,
            );
            const curve = 1 - Math.exp((-procElapsedMs / expectedProcMs) * 1.4);
            const nextPct = Math.min(
              92,
              Math.max(55, Math.round(55 + curve * 37)),
            );
            return {
              ...prev,
              stage: "processing",
              percent: nextPct,
              label: "AI đang nhận diện món & ước lượng khẩu phần...",
              uploadPercent: 100,
              ...timing,
            };
          }
          return {
            ...prev,
            ...timing,
          };
        });
      }, 150);

      try {
        // Stage 1: Resize & compress image on device
        const preparedUri = await optimizeImageForAnalysis(parsed.data.imageUri);
        if (abortController.signal.aborted) {
          throw new Error("Đã hủy phân tích");
        }

        const file = await buildImageUploadFile(preparedUri);

        // Stage 2: Upload image with real Axios byte progress
        currentStage = "uploading";
        latestUploadPct = 0;
        setProgress({
          stage: "uploading",
          percent: 20,
          label: "Đang gửi ảnh lên máy chủ...",
          uploadPercent: 0,
          ...calcTiming(Date.now()),
        });

        const response = await analyzeMutateAsync({
          data: {
            image: file,
            container_type: parsed.data.containerType,
            response_format: parsed.data.responseFormat,
          },
          signal: abortController.signal,
          onUploadProgress: (event) => {
            const ratio = computeUploadRatio(event);
            const uploadPct = Math.round(ratio * 100);
            latestUploadPct = uploadPct;

            if (ratio >= 0.999) {
              if (currentStage === "uploading") {
                currentStage = "processing";
                uploadCompletedAt = Date.now();
              }
              setProgress((prev) => ({
                ...prev,
                stage: "processing",
                percent: Math.max(prev.percent, 55),
                label: "AI đang nhận diện món & ước lượng khẩu phần...",
                uploadPercent: 100,
                ...calcTiming(Date.now()),
              }));
              return;
            }

            const overallPct = Math.round(20 + ratio * 35);
            setProgress((prev) => ({
              ...prev,
              stage: "uploading",
              percent: Math.max(prev.percent, overallPct),
              label: `Đang gửi ảnh lên máy chủ (${uploadPct}%)...`,
              uploadPercent: uploadPct,
              ...calcTiming(Date.now()),
            }));
          },
        });

        // Stage 4: Finalizing nutrition mapping
        currentStage = "finalizing";
        setProgress({
          stage: "finalizing",
          percent: 96,
          label: "Đang tổng hợp calo & dưỡng chất...",
          uploadPercent: latestUploadPct ?? 100,
          ...calcTiming(Date.now()),
        });

        const result = mapAnalyzeResponse(response);
        const totalMs = Date.now() - startedAt;
        avgDurationMsRef.current = Math.min(
          20000,
          Math.max(800, Math.round(avgDurationMsRef.current * 0.6 + totalMs * 0.4)),
        );

        setProgress({
          stage: "done",
          percent: 100,
          label: "Hoàn tất phân tích!",
          uploadPercent: 100,
          elapsedSeconds: Number((totalMs / 1000).toFixed(1)),
          estimatedRemainingSeconds: 0,
        });

        queryClient.invalidateQueries({
          queryKey: analyzerQueryKeys.result(keyOf(parsed.data)),
        });
        return result;
      } finally {
        stopTimer();
        setIsRunning(false);
        if (abortControllerRef.current === abortController) {
          abortControllerRef.current = null;
        }
      }
    },
    [analyzeMutateAsync, queryClient, stopTimer],
  );

  return {
    analyze,
    isAnalyzing: isRunning || isMutationPending,
    progress,
    error,
    reset,
  };
};
