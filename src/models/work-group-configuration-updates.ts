import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerContentEncryptionConfigurationSchema,
  type CustomerContentEncryptionConfiguration,
} from "./customer-content-encryption-configuration.js";
import { engineConfigurationSchema, type EngineConfiguration } from "./engine-configuration.js";
import { engineVersionSchema, type EngineVersion } from "./engine-version.js";
import {
  managedQueryResultsConfigurationUpdatesSchema,
  type ManagedQueryResultsConfigurationUpdates,
} from "./managed-query-results-configuration-updates.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import {
  queryResultsS3AccessGrantsConfigurationSchema,
  type QueryResultsS3AccessGrantsConfiguration,
} from "./query-results-s3-access-grants-configuration.js";
import {
  resultConfigurationUpdatesSchema,
  type ResultConfigurationUpdates,
} from "./result-configuration-updates.js";

export type WorkGroupConfigurationUpdates = {
  /**
   * If set to "true", the settings for the workgroup override client-side settings. If set to
   * "false" client-side settings are used. For more information, see Workgroup Settings Override
   * Client-Side Settings.
   */
  enforceWorkGroupConfiguration?: boolean;
  resultConfigurationUpdates?: ResultConfigurationUpdates;
  managedQueryResultsConfigurationUpdates?: ManagedQueryResultsConfigurationUpdates;
  /** Indicates whether this workgroup enables publishing metrics to Amazon CloudWatch. */
  publishCloudWatchMetricsEnabled?: boolean;
  /**
   * The upper limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to
   * scan.
   */
  bytesScannedCutoffPerQuery?: number;
  /**
   * Indicates that the data usage control limit per query is removed.
   * WorkGroupConfiguration$BytesScannedCutoffPerQuery
   */
  removeBytesScannedCutoffPerQuery?: boolean;
  /**
   * If set to true, allows members assigned to a workgroup to specify Amazon S3 Requester Pays
   * buckets in queries. If set to false, workgroup members cannot query data from Requester Pays
   * buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default
   * is false. For more information about Requester Pays buckets, see Requester Pays Buckets in the
   * Amazon Simple Storage Service Developer Guide.
   */
  requesterPaysEnabled?: boolean;
  engineVersion?: EngineVersion;
  /** Removes content encryption configuration from an Apache Spark-enabled Athena workgroup. */
  removeCustomerContentEncryptionConfiguration?: boolean;
  /** Contains a user defined string in JSON format for a Spark-enabled workgroup. */
  additionalConfiguration?: string;
  /**
   * The ARN of the execution role used to access user resources for Spark sessions and Identity
   * Center enabled workgroups. This property applies only to Spark enabled workgroups and Identity
   * Center enabled workgroups.
   */
  executionRole?: string;
  customerContentEncryptionConfiguration?: CustomerContentEncryptionConfiguration;
  /**
   * Enforces a minimal level of encryption for the workgroup for query and calculation results that
   * are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum
   * level set by the administrator or higher when they submit queries. This setting does not apply
   * to Spark-enabled workgroups. The EnforceWorkGroupConfiguration setting takes precedence over
   * the EnableMinimumEncryptionConfiguration flag. This means that if EnforceWorkGroupConfiguration
   * is true, the EnableMinimumEncryptionConfiguration flag is ignored, and the workgroup
   * configuration for encryption is used.
   */
  enableMinimumEncryptionConfiguration?: boolean;
  queryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
  monitoringConfiguration?: MonitoringConfiguration;
  engineConfiguration?: EngineConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workGroupConfigurationUpdatesSchema: Schema<WorkGroupConfigurationUpdates> =
  s.object<WorkGroupConfigurationUpdates>(
    {
      enforceWorkGroupConfiguration: s.optional(s.boolean()),
      resultConfigurationUpdates: s.optional(s.lazy(() => resultConfigurationUpdatesSchema)),
      managedQueryResultsConfigurationUpdates: s.optional(
        s.lazy(() => managedQueryResultsConfigurationUpdatesSchema),
      ),
      publishCloudWatchMetricsEnabled: s.optional(s.boolean()),
      bytesScannedCutoffPerQuery: s.optional(s.int()),
      removeBytesScannedCutoffPerQuery: s.optional(s.boolean()),
      requesterPaysEnabled: s.optional(s.boolean()),
      engineVersion: s.optional(s.lazy(() => engineVersionSchema)),
      removeCustomerContentEncryptionConfiguration: s.optional(s.boolean()),
      additionalConfiguration: s.optional(s.string()),
      executionRole: s.optional(s.string()),
      customerContentEncryptionConfiguration: s.optional(
        s.lazy(() => customerContentEncryptionConfigurationSchema),
      ),
      enableMinimumEncryptionConfiguration: s.optional(s.boolean()),
      queryResultsS3AccessGrantsConfiguration: s.optional(
        s.lazy(() => queryResultsS3AccessGrantsConfigurationSchema),
      ),
      monitoringConfiguration: s.optional(s.lazy(() => monitoringConfigurationSchema)),
      engineConfiguration: s.optional(s.lazy(() => engineConfigurationSchema)),
      _keysMap: {
        enforceWorkGroupConfiguration: "EnforceWorkGroupConfiguration",
        resultConfigurationUpdates: "ResultConfigurationUpdates",
        managedQueryResultsConfigurationUpdates: "ManagedQueryResultsConfigurationUpdates",
        publishCloudWatchMetricsEnabled: "PublishCloudWatchMetricsEnabled",
        bytesScannedCutoffPerQuery: "BytesScannedCutoffPerQuery",
        removeBytesScannedCutoffPerQuery: "RemoveBytesScannedCutoffPerQuery",
        requesterPaysEnabled: "RequesterPaysEnabled",
        engineVersion: "EngineVersion",
        removeCustomerContentEncryptionConfiguration: "RemoveCustomerContentEncryptionConfiguration",
        additionalConfiguration: "AdditionalConfiguration",
        executionRole: "ExecutionRole",
        customerContentEncryptionConfiguration: "CustomerContentEncryptionConfiguration",
        enableMinimumEncryptionConfiguration: "EnableMinimumEncryptionConfiguration",
        queryResultsS3AccessGrantsConfiguration: "QueryResultsS3AccessGrantsConfiguration",
        monitoringConfiguration: "MonitoringConfiguration",
        engineConfiguration: "EngineConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
