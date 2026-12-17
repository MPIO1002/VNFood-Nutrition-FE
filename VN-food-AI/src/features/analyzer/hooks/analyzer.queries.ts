import {
  analyzeFoodApiV1FoodAnalyzePost,
  getAnalyzeFoodApiV1FoodAnalyzePostMutationKey,
  type AnalyzeFoodApiV1FoodAnalyzePostMutationError,
  type AnalyzeFoodApiV1FoodAnalyzePostMutationResult,
  type AnalyzeFoodApiV1FoodAnalyzePostMutationVariables,
} from "@/api/generated";
import { useMutation } from "@tanstack/react-query";
import type { AxiosProgressEvent } from "axios";

export const analyzerQueryKeys = {
  all: ["analyzer"] as const,
  result: (imageKey: string) => ["analyzer", "result", imageKey] as const,
};

export type AnalyzeFoodRequestVariables =
  AnalyzeFoodApiV1FoodAnalyzePostMutationVariables & {
    onUploadProgress?: (event: AxiosProgressEvent) => void;
    signal?: AbortSignal;
  };

export const useAnalyzeFoodMutation = () => {
  const mutation = useMutation<
    AnalyzeFoodApiV1FoodAnalyzePostMutationResult,
    AnalyzeFoodApiV1FoodAnalyzePostMutationError,
    AnalyzeFoodRequestVariables
  >({
    mutationKey: getAnalyzeFoodApiV1FoodAnalyzePostMutationKey(),
    mutationFn: ({ data, onUploadProgress, signal }) =>
      analyzeFoodApiV1FoodAnalyzePost(
        data,
        {
          timeout: 300000,
          onUploadProgress,
        },
        signal,
      ),
  });
  return { ...mutation };
};
