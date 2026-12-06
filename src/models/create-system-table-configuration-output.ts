import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableNameSchema, type TableName } from "./table-name.js";

export type CreateSystemTableConfigurationOutput = {
  /** The system table configuration that was created. Always ALL. */
  tableName?: TableName;
  /**
   * The Amazon Resource Name (ARN) of the AWS Key Management Service (AWS KMS) key used for
   * encrypting the system table data.
   */
  kmsKeyArn?: string;
  /** The date and time the system table configuration was created. */
  createdAt?: Date;
  /** The date and time the system table configuration was last modified. */
  lastModifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSystemTableConfigurationOutputSchema: Schema<CreateSystemTableConfigurationOutput> =
  s.object<CreateSystemTableConfigurationOutput>(
    {
      tableName: s.optional(s.lazy(() => tableNameSchema)),
      kmsKeyArn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      lastModifiedAt: s.optional(s.dateTime()),
      _keysMap: {
        tableName: "TableName",
        kmsKeyArn: "KmsKeyArn",
        createdAt: "CreatedAt",
        lastModifiedAt: "LastModifiedAt",
      },
    },
    { additionalProperties: s.json() },
  );
