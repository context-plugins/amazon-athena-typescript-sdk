import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type SessionConfiguration = {
  /**
   * The ARN of the execution role used to access user resources for Spark sessions and Identity
   * Center enabled workgroups. This property applies only to Spark enabled workgroups and Identity
   * Center enabled workgroups.
   */
  executionRole?: string;
  /** The Amazon S3 location that stores information for the notebook. */
  workingDirectory?: string;
  /** The idle timeout in seconds for the session. */
  idleTimeoutSeconds?: number;
  /** The idle timeout in seconds for the session. */
  sessionIdleTimeoutInMinutes?: number;
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionConfigurationSchema: Schema<SessionConfiguration> = s.object<SessionConfiguration>(
  {
    executionRole: s.optional(s.string()),
    workingDirectory: s.optional(s.string()),
    idleTimeoutSeconds: s.optional(s.int()),
    sessionIdleTimeoutInMinutes: s.optional(s.int()),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    _keysMap: {
      executionRole: "ExecutionRole",
      workingDirectory: "WorkingDirectory",
      idleTimeoutSeconds: "IdleTimeoutSeconds",
      sessionIdleTimeoutInMinutes: "SessionIdleTimeoutInMinutes",
      encryptionConfiguration: "EncryptionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
