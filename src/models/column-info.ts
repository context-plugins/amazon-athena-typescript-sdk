import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nullableSchema, type Nullable } from "./nullable.js";

export type ColumnInfo = {
  /** The catalog to which the query results belong. */
  catalogName?: string;
  /** The schema name (database name) to which the query results belong. */
  schemaName?: string;
  /** The table name for the query results. */
  tableName?: string;
  /** The name of the column. */
  name: string;
  /** A column label. */
  label?: string;
  /** The data type of the column. */
  type: string;
  /**
   * For DECIMAL data types, specifies the total number of digits, up to 38. For performance
   * reasons, we recommend up to 18 digits.
   */
  precision?: number;
  /**
   * For DECIMAL data types, specifies the total number of digits in the fractional part of the
   * value. Defaults to 0.
   */
  scale?: number;
  /** Unsupported constraint. This value always shows as UNKNOWN. */
  nullable?: Nullable;
  /** Indicates whether values in the column are case-sensitive. */
  caseSensitive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnInfoSchema: Schema<ColumnInfo> = s.object<ColumnInfo>(
  {
    catalogName: s.optional(s.string()),
    schemaName: s.optional(s.string()),
    tableName: s.optional(s.string()),
    name: s.string(),
    label: s.optional(s.string()),
    type: s.string(),
    precision: s.optional(s.int()),
    scale: s.optional(s.int()),
    nullable: s.optional(s.lazy(() => nullableSchema)),
    caseSensitive: s.optional(s.boolean()),
    _keysMap: {
      catalogName: "CatalogName",
      schemaName: "SchemaName",
      tableName: "TableName",
      name: "Name",
      label: "Label",
      type: "Type",
      precision: "Precision",
      scale: "Scale",
      nullable: "Nullable",
      caseSensitive: "CaseSensitive",
    },
  },
  { additionalProperties: s.json() },
);
