import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSchema, type Column } from "./column.js";

export type TableMetadata = {
  /** The name of the table. */
  name: string;
  /** The time that the table was created. */
  createTime?: Date;
  /** The last time the table was accessed. */
  lastAccessTime?: Date;
  /** The type of table. In Athena, only EXTERNAL_TABLE is supported. */
  tableType?: string;
  /** A list of the columns in the table. */
  columns?: Column[];
  /** A list of the partition keys in the table. */
  partitionKeys?: Column[];
  /** A set of custom key/value pairs for table properties. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableMetadataSchema: Schema<TableMetadata> = s.object<TableMetadata>(
  {
    name: s.string(),
    createTime: s.optional(s.dateTime()),
    lastAccessTime: s.optional(s.dateTime()),
    tableType: s.optional(s.string()),
    columns: s.optional(s.array(s.lazy(() => columnSchema))),
    partitionKeys: s.optional(s.array(s.lazy(() => columnSchema))),
    parameters: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      createTime: "CreateTime",
      lastAccessTime: "LastAccessTime",
      tableType: "TableType",
      columns: "Columns",
      partitionKeys: "PartitionKeys",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
