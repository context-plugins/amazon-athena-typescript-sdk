import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The system table configuration. Always ALL. */
export const TableNameVariantSocfvb = {
  All: "ALL",
} as const;
export type TableNameVariantSocfvb =
  | (typeof TableNameVariantSocfvb)[keyof typeof TableNameVariantSocfvb]
  | (string & {});

export const tableNameVariantSocfvbSchema: EnumSchema<TableNameVariantSocfvb> =
  s.enumOf<TableNameVariantSocfvb>(TableNameVariantSocfvb);
