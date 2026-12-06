import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutCapacityAssignmentConfiguration = {
  AmazonAthenaPutCapacityAssignmentConfiguration: "AmazonAthena.PutCapacityAssignmentConfiguration",
} as const;
export type XAmzTargetPutCapacityAssignmentConfiguration =
  | (typeof XAmzTargetPutCapacityAssignmentConfiguration)[keyof typeof XAmzTargetPutCapacityAssignmentConfiguration]
  | (string & {});

export const xAmzTargetPutCapacityAssignmentConfigurationSchema: EnumSchema<XAmzTargetPutCapacityAssignmentConfiguration> =
  s.enumOf<XAmzTargetPutCapacityAssignmentConfiguration>(XAmzTargetPutCapacityAssignmentConfiguration);
