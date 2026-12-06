import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedQueryResultsEncryptionConfigurationSchema,
  type ManagedQueryResultsEncryptionConfiguration,
} from "./managed-query-results-encryption-configuration.js";

export type ManagedQueryResultsConfigurationUpdates = {
  /** If set to true, specifies that Athena manages query results in Athena owned storage. */
  enabled?: boolean;
  encryptionConfiguration?: ManagedQueryResultsEncryptionConfiguration;
  /**
   * If set to true, it removes workgroup from Athena owned storage. The existing query results are
   * cleaned up after 24hrs. You must provide query results in location specified under
   * ResultConfiguration$OutputLocation.
   */
  removeEncryptionConfiguration?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedQueryResultsConfigurationUpdatesSchema: Schema<ManagedQueryResultsConfigurationUpdates> =
  s.object<ManagedQueryResultsConfigurationUpdates>(
    {
      enabled: s.optional(s.boolean()),
      encryptionConfiguration: s.optional(s.lazy(() => managedQueryResultsEncryptionConfigurationSchema)),
      removeEncryptionConfiguration: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
        encryptionConfiguration: "EncryptionConfiguration",
        removeEncryptionConfiguration: "RemoveEncryptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
