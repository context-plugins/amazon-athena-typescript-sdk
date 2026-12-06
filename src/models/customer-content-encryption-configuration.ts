import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerContentEncryptionConfiguration = {
  /** The customer managed KMS key that is used to encrypt the user's data stores in Athena. */
  kmsKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerContentEncryptionConfigurationSchema: Schema<CustomerContentEncryptionConfiguration> =
  s.object<CustomerContentEncryptionConfiguration>(
    {
      kmsKey: s.string(),
      _keysMap: {
        kmsKey: "KmsKey",
      },
    },
    { additionalProperties: s.json() },
  );
