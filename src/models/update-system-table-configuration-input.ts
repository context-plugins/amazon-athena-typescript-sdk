import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSystemTableConfigurationInput = {
  /** The system table configuration to update. The only accepted value is ALL. @default "ALL" */
  tableName?: "ALL";
  /**
   * The Amazon Resource Name (ARN) of the AWS Key Management Service (AWS KMS) key to use for
   * encrypting the system table data. The encryption key is immutable while the system table
   * exists, so a change takes effect only after the table has been deleted.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSystemTableConfigurationInputSchema: Schema<UpdateSystemTableConfigurationInput> =
  s.object<UpdateSystemTableConfigurationInput>(
    {
      tableName: s.defaulted(s.literal("ALL"), "ALL"),
      kmsKeyArn: s.optional(s.string()),
      _keysMap: {
        tableName: "TableName",
        kmsKeyArn: "KmsKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
