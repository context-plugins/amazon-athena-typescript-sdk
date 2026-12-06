import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSystemTableConfigurationInput = {
  /** The system table configuration to delete. The only accepted value is ALL. @default "ALL" */
  tableName?: "ALL";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSystemTableConfigurationInputSchema: Schema<DeleteSystemTableConfigurationInput> =
  s.object<DeleteSystemTableConfigurationInput>(
    {
      tableName: s.defaulted(s.literal("ALL"), "ALL"),
      _keysMap: {
        tableName: "TableName",
      },
    },
    { additionalProperties: s.json() },
  );
