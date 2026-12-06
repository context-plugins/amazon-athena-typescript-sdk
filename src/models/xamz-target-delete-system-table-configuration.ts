import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSystemTableConfiguration = {
  AmazonAthenaDeleteSystemTableConfiguration: "AmazonAthena.DeleteSystemTableConfiguration",
} as const;
export type XAmzTargetDeleteSystemTableConfiguration =
  | (typeof XAmzTargetDeleteSystemTableConfiguration)[keyof typeof XAmzTargetDeleteSystemTableConfiguration]
  | (string & {});

export const xAmzTargetDeleteSystemTableConfigurationSchema: EnumSchema<XAmzTargetDeleteSystemTableConfiguration> =
  s.enumOf<XAmzTargetDeleteSystemTableConfiguration>(XAmzTargetDeleteSystemTableConfiguration);
