import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateSystemTableConfigurationInput = {
  /**
   * A unique case-sensitive string used to ensure the request to create the system table
   * configuration is idempotent (executes only once). If another CreateSystemTableConfiguration
   * request is received with the same client token but different parameters, the request fails with
   * an InvalidRequestException.
   */
  clientRequestToken?: string;
  /**
   * The system table configuration to create. The only accepted value is ALL, the reserved keyword
   * that enables all system tables for the account.
   *
   * @default "ALL"
   */
  tableName?: "ALL";
  /**
   * The Amazon Resource Name (ARN) of the AWS Key Management Service (AWS KMS) key to use for
   * encrypting the system table data.
   */
  kmsKeyArn?: string;
  /** The tags to add to the system table configuration. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSystemTableConfigurationInputSchema: Schema<CreateSystemTableConfigurationInput> =
  s.object<CreateSystemTableConfigurationInput>(
    {
      clientRequestToken: s.optional(s.string()),
      tableName: s.defaulted(s.literal("ALL"), "ALL"),
      kmsKeyArn: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        clientRequestToken: "ClientRequestToken",
        tableName: "TableName",
        kmsKeyArn: "KmsKeyArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
