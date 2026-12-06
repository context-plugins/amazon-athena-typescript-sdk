import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedQueryResultsEncryptionConfigurationSchema,
  type ManagedQueryResultsEncryptionConfiguration,
} from "./managed-query-results-encryption-configuration.js";

export type ManagedQueryResultsConfiguration = {
  /**
   * If set to true, allows you to store query results in Athena owned storage. If set to false,
   * workgroup member stores query results in location specified under
   * ResultConfiguration$OutputLocation. The default is false. A workgroup cannot have the
   * ResultConfiguration$OutputLocation parameter when you set this field to true.
   */
  enabled: boolean;
  encryptionConfiguration?: ManagedQueryResultsEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedQueryResultsConfigurationSchema: Schema<ManagedQueryResultsConfiguration> =
  s.object<ManagedQueryResultsConfiguration>(
    {
      enabled: s.boolean(),
      encryptionConfiguration: s.optional(s.lazy(() => managedQueryResultsEncryptionConfigurationSchema)),
      _keysMap: {
        enabled: "Enabled",
        encryptionConfiguration: "EncryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
