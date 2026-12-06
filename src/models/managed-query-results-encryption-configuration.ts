import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedQueryResultsEncryptionConfiguration = {
  /** The ARN of an KMS key for encrypting managed query results. */
  kmsKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedQueryResultsEncryptionConfigurationSchema: Schema<ManagedQueryResultsEncryptionConfiguration> =
  s.object<ManagedQueryResultsEncryptionConfiguration>(
    {
      kmsKey: s.string(),
      _keysMap: {
        kmsKey: "KmsKey",
      },
    },
    { additionalProperties: s.json() },
  );
