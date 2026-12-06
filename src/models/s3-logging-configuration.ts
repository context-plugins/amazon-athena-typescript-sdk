import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3LoggingConfiguration = {
  /** Enables S3 log delivery. */
  enabled: boolean;
  /** The KMS key ARN to encrypt the logs published to the given Amazon S3 destination. */
  kmsKey?: string;
  /** The Amazon S3 destination URI for log publishing. */
  logLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LoggingConfigurationSchema: Schema<S3LoggingConfiguration> = s.object<S3LoggingConfiguration>(
  {
    enabled: s.boolean(),
    kmsKey: s.optional(s.string()),
    logLocation: s.optional(s.string()),
    _keysMap: {
      enabled: "Enabled",
      kmsKey: "KmsKey",
      logLocation: "LogLocation",
    },
  },
  { additionalProperties: s.json() },
);
