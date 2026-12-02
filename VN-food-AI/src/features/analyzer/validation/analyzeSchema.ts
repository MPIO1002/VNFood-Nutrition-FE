import { CONTAINER_KEYS } from "@/constants/containers";
import { z } from "zod";

/** 1. Input do UI tạo ra trước khi upload */
export const ContainerTypeSchema = z.enum(CONTAINER_KEYS);
export const ResponseFormatSchema = z.enum(["full", "nutrition"]);

export const AnalyzeRequestSchema = z.object({
  imageUri: z.string().trim().nonempty("Vui lòng chọn hoặc chụp ảnh món ăn"),
  containerType: ContainerTypeSchema.nullish(),
  responseFormat: ResponseFormatSchema.default("full"),
});
export type AnalyzeRequestInput = z.infer<typeof AnalyzeRequestSchema>;

/** 2. Validate thao tác sửa khẩu phần trên UI */
export const ComponentWeightSchema = z.coerce
  .number()
  .min(0, "Khối lượng không hợp lệ")
  .max(5000, "Khối lượng quá lớn");
