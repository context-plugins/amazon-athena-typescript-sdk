import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of query statement that was run. DDL indicates DDL query statements. DML indicates DML
 * (Data Manipulation Language) query statements, such as CREATE TABLE AS SELECT. UTILITY indicates
 * query statements other than DDL and DML, such as SHOW CREATE TABLE, EXPLAIN, DESCRIBE, or SHOW
 * TABLES.
 */
export const StatementType = {
  Ddl: "DDL",
  Dml: "DML",
  Utility: "UTILITY",
} as const;
export type StatementType = (typeof StatementType)[keyof typeof StatementType] | (string & {});

export const statementTypeSchema: EnumSchema<StatementType> = s.enumOf<StatementType>(StatementType);
