import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The system table configuration that was created. Always ALL. */
export const TableName = {
  All: "ALL",
} as const;
export type TableName = (typeof TableName)[keyof typeof TableName] | (string & {});

export const tableNameSchema: EnumSchema<TableName> = s.enumOf<TableName>(TableName);
