import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLoggingConfiguration = {
  /** Enables CloudWatch logging. */
  enabled: boolean;
  /** The name of the log group in Amazon CloudWatch Logs where you want to publish your logs. */
  logGroup?: string;
  /** Prefix for the CloudWatch log stream name. */
  logStreamNamePrefix?: string;
  /** The types of logs that you want to publish to CloudWatch. */
  logTypes?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLoggingConfigurationSchema: Schema<CloudWatchLoggingConfiguration> =
  s.object<CloudWatchLoggingConfiguration>(
    {
      enabled: s.boolean(),
      logGroup: s.optional(s.string()),
      logStreamNamePrefix: s.optional(s.string()),
      logTypes: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        enabled: "Enabled",
        logGroup: "LogGroup",
        logStreamNamePrefix: "LogStreamNamePrefix",
        logTypes: "LogTypes",
      },
    },
    { additionalProperties: s.json() },
  );
