import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingConfigurationSchema,
  type CloudWatchLoggingConfiguration,
} from "./cloud-watch-logging-configuration.js";
import {
  managedLoggingConfigurationSchema,
  type ManagedLoggingConfiguration,
} from "./managed-logging-configuration.js";
import { s3LoggingConfigurationSchema, type S3LoggingConfiguration } from "./s3-logging-configuration.js";

export type MonitoringConfiguration = {
  cloudWatchLoggingConfiguration?: CloudWatchLoggingConfiguration;
  managedLoggingConfiguration?: ManagedLoggingConfiguration;
  s3LoggingConfiguration?: S3LoggingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitoringConfigurationSchema: Schema<MonitoringConfiguration> =
  s.object<MonitoringConfiguration>(
    {
      cloudWatchLoggingConfiguration: s.optional(s.lazy(() => cloudWatchLoggingConfigurationSchema)),
      managedLoggingConfiguration: s.optional(s.lazy(() => managedLoggingConfigurationSchema)),
      s3LoggingConfiguration: s.optional(s.lazy(() => s3LoggingConfigurationSchema)),
      _keysMap: {
        cloudWatchLoggingConfiguration: "CloudWatchLoggingConfiguration",
        managedLoggingConfiguration: "ManagedLoggingConfiguration",
        s3LoggingConfiguration: "S3LoggingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
