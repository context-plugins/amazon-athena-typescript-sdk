import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionOptionSchema, type EncryptionOption } from "./encryption-option.js";

export type EncryptionConfiguration = {
  /**
   * Indicates whether Amazon S3 server-side encryption with Amazon S3-managed keys (SSE_S3),
   * server-side encryption with KMS-managed keys (SSE_KMS), or client-side encryption with
   * KMS-managed keys (CSE_KMS) is used. If a query runs in a workgroup and the workgroup overrides
   * client-side settings, then the workgroup's setting for encryption is used. It specifies whether
   * query results must be encrypted, for all queries that run in this workgroup.
   */
  encryptionOption: EncryptionOption;
  /** For SSE_KMS and CSE_KMS, this is the KMS key ARN or ID. */
  kmsKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      encryptionOption: encryptionOptionSchema,
      kmsKey: s.optional(s.string()),
      _keysMap: {
        encryptionOption: "EncryptionOption",
        kmsKey: "KmsKey",
      },
    },
    { additionalProperties: s.json() },
  );
