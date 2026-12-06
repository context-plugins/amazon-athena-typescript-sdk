import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSystemTableConfiguration = {
  AmazonAthenaUpdateSystemTableConfiguration: "AmazonAthena.UpdateSystemTableConfiguration",
} as const;
export type XAmzTargetUpdateSystemTableConfiguration =
  | (typeof XAmzTargetUpdateSystemTableConfiguration)[keyof typeof XAmzTargetUpdateSystemTableConfiguration]
  | (string & {});

export const xAmzTargetUpdateSystemTableConfigurationSchema: EnumSchema<XAmzTargetUpdateSystemTableConfiguration> =
  s.enumOf<XAmzTargetUpdateSystemTableConfiguration>(XAmzTargetUpdateSystemTableConfiguration);
