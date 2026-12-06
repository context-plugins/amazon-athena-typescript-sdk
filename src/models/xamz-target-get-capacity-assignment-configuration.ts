import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCapacityAssignmentConfiguration = {
  AmazonAthenaGetCapacityAssignmentConfiguration: "AmazonAthena.GetCapacityAssignmentConfiguration",
} as const;
export type XAmzTargetGetCapacityAssignmentConfiguration =
  | (typeof XAmzTargetGetCapacityAssignmentConfiguration)[keyof typeof XAmzTargetGetCapacityAssignmentConfiguration]
  | (string & {});

export const xAmzTargetGetCapacityAssignmentConfigurationSchema: EnumSchema<XAmzTargetGetCapacityAssignmentConfiguration> =
  s.enumOf<XAmzTargetGetCapacityAssignmentConfiguration>(XAmzTargetGetCapacityAssignmentConfiguration);
