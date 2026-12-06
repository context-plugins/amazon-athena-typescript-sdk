import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTableMetadata = {
  AmazonAthenaListTableMetadata: "AmazonAthena.ListTableMetadata",
} as const;
export type XAmzTargetListTableMetadata =
  | (typeof XAmzTargetListTableMetadata)[keyof typeof XAmzTargetListTableMetadata]
  | (string & {});

export const xAmzTargetListTableMetadataSchema: EnumSchema<XAmzTargetListTableMetadata> =
  s.enumOf<XAmzTargetListTableMetadata>(XAmzTargetListTableMetadata);
