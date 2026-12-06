import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDataCatalogs = {
  AmazonAthenaListDataCatalogs: "AmazonAthena.ListDataCatalogs",
} as const;
export type XAmzTargetListDataCatalogs =
  | (typeof XAmzTargetListDataCatalogs)[keyof typeof XAmzTargetListDataCatalogs]
  | (string & {});

export const xAmzTargetListDataCatalogsSchema: EnumSchema<XAmzTargetListDataCatalogs> =
  s.enumOf<XAmzTargetListDataCatalogs>(XAmzTargetListDataCatalogs);
