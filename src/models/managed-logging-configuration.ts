import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedLoggingConfiguration = {
  /** Enables mamanged log persistence. */
  enabled: boolean;
  /** The KMS key ARN to encrypt the logs stored in managed log persistence. */
  kmsKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedLoggingConfigurationSchema: Schema<ManagedLoggingConfiguration> =
  s.object<ManagedLoggingConfiguration>(
    {
      enabled: s.boolean(),
      kmsKey: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        kmsKey: "KmsKey",
      },
    },
    { additionalProperties: s.json() },
  );
