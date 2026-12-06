import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplicationDpuSizes = {
  AmazonAthenaListApplicationDpuSizes: "AmazonAthena.ListApplicationDPUSizes",
} as const;
export type XAmzTargetListApplicationDpuSizes =
  | (typeof XAmzTargetListApplicationDpuSizes)[keyof typeof XAmzTargetListApplicationDpuSizes]
  | (string & {});

export const xAmzTargetListApplicationDpuSizesSchema: EnumSchema<XAmzTargetListApplicationDpuSizes> =
  s.enumOf<XAmzTargetListApplicationDpuSizes>(XAmzTargetListApplicationDpuSizes);
