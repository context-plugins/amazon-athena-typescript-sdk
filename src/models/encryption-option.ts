import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether Amazon S3 server-side encryption with Amazon S3-managed keys (SSE_S3),
 * server-side encryption with KMS-managed keys (SSE_KMS), or client-side encryption with
 * KMS-managed keys (CSE_KMS) is used. If a query runs in a workgroup and the workgroup overrides
 * client-side settings, then the workgroup's setting for encryption is used. It specifies whether
 * query results must be encrypted, for all queries that run in this workgroup.
 */
export const EncryptionOption = {
  SseS3: "SSE_S3",
  SseKms: "SSE_KMS",
  CseKms: "CSE_KMS",
} as const;
export type EncryptionOption = (typeof EncryptionOption)[keyof typeof EncryptionOption] | (string & {});

export const encryptionOptionSchema: EnumSchema<EncryptionOption> =
  s.enumOf<EncryptionOption>(EncryptionOption);
