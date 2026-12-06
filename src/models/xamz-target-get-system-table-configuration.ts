import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSystemTableConfiguration = {
  AmazonAthenaGetSystemTableConfiguration: "AmazonAthena.GetSystemTableConfiguration",
} as const;
export type XAmzTargetGetSystemTableConfiguration =
  | (typeof XAmzTargetGetSystemTableConfiguration)[keyof typeof XAmzTargetGetSystemTableConfiguration]
  | (string & {});

export const xAmzTargetGetSystemTableConfigurationSchema: EnumSchema<XAmzTargetGetSystemTableConfiguration> =
  s.enumOf<XAmzTargetGetSystemTableConfiguration>(XAmzTargetGetSystemTableConfiguration);
