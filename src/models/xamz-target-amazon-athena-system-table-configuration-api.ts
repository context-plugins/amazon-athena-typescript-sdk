import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonAthenaSystemTableConfigurationApi = {
  AmazonAthenaCreateSystemTableConfiguration: "AmazonAthena.CreateSystemTableConfiguration",
} as const;
export type XAmzTargetAmazonAthenaSystemTableConfigurationApi =
  | (typeof XAmzTargetAmazonAthenaSystemTableConfigurationApi)[keyof typeof XAmzTargetAmazonAthenaSystemTableConfigurationApi]
  | (string & {});

export const xAmzTargetAmazonAthenaSystemTableConfigurationApiSchema: EnumSchema<XAmzTargetAmazonAthenaSystemTableConfigurationApi> =
  s.enumOf<XAmzTargetAmazonAthenaSystemTableConfigurationApi>(
    XAmzTargetAmazonAthenaSystemTableConfigurationApi,
  );
