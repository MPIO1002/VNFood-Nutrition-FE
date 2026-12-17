import {
  BodyUploadMealImageApiV1ImagePost,
  CalcucaloApiNutritionMealsImageUploadResponse,
  HTTPValidationError,
  MealCreateRequest,
  MealResponse,
} from "@/api/generated/model";
import { ErrorType } from "@/api/mutator/axios-instance";
import { APIMutatorOptions } from "@/api/types/api";
import { diaryQueryKeys } from "@/features/diary";
import { buildImageUploadFile } from "@/lib/upload-file";
import { dateUtils } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import {
  mealQueryKeys,
  useCreateMealMutation,
  useUploadMealImageMutation,
} from "./meal.queries";

export const useMeal = () => {
  const queryClient = useQueryClient();
  const createMealMutation = useCreateMealMutation();
  const uploadMealImageMutation = useUploadMealImageMutation();

  const handleCreateMeal = useCallback(
    (
      data: MealCreateRequest,
      options?: APIMutatorOptions<MealResponse, MealCreateRequest>,
    ) => {
      createMealMutation.mutate(
        { data },
        {
          onSuccess: (res) => {
            queryClient.invalidateQueries({
              queryKey: mealQueryKeys.daily(dateUtils.now()),
            });
            queryClient.invalidateQueries({
              queryKey: diaryQueryKeys.months(),
            });
            options?.onSuccess?.(res);
          },
          onError: (e) => {
            options?.onError?.(e);
          },
          onSettled: (res, e, req) => {
            options?.onSettled?.(res, e, { ...req.data });
          },
        },
      );
    },
    [createMealMutation, queryClient],
  );

  const handleUploadMealImage = useCallback(
    async (
      imageUri: string,
      options?: APIMutatorOptions<
        CalcucaloApiNutritionMealsImageUploadResponse,
        BodyUploadMealImageApiV1ImagePost
      >,
    ) => {
      let response: CalcucaloApiNutritionMealsImageUploadResponse | undefined =
        undefined;
      let error: ErrorType<HTTPValidationError> | null = null;
      let file: File | Blob = {
        uri: "",
        name: "food-image.jpg",
        type: "image/jpeg",
      } as unknown as Blob;

      try {
        file = await buildImageUploadFile(imageUri);

        response = await uploadMealImageMutation.mutateAsync({
          data: {
            image: file,
          },
        });
        return response.image_url;
      } catch (e) {
        error = (e as ErrorType<HTTPValidationError>) ?? null;
        options?.onError?.(error);
      } finally {
        options?.onSettled?.(response, error, {
          image: file,
        });
      }
    },
    [uploadMealImageMutation, queryClient],
  );

  return { handleCreateMeal, handleUploadMealImage };
};
