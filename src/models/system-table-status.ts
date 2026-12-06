import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SystemTableStatus = {
  /** The name of the system table, such as QUERY_EXECUTIONS. @default "QUERY_EXECUTIONS" */
  tableName?: "QUERY_EXECUTIONS";
  /** Indicates whether the system table is enabled for the account. */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemTableStatusSchema: Schema<SystemTableStatus> = s.object<SystemTableStatus>(
  {
    tableName: s.defaulted(s.literal("QUERY_EXECUTIONS"), "QUERY_EXECUTIONS"),
    enabled: s.boolean(),
    _keysMap: {
      tableName: "TableName",
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
