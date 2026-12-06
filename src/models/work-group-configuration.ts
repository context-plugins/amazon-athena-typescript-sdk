import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerContentEncryptionConfigurationSchema,
  type CustomerContentEncryptionConfiguration,
} from "./customer-content-encryption-configuration.js";
import { engineConfigurationSchema, type EngineConfiguration } from "./engine-configuration.js";
import { engineVersionSchema, type EngineVersion } from "./engine-version.js";
import {
  identityCenterConfigurationSchema,
  type IdentityCenterConfiguration,
} from "./identity-center-configuration.js";
import {
  managedQueryResultsConfigurationSchema,
  type ManagedQueryResultsConfiguration,
} from "./managed-query-results-configuration.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import {
  queryResultsS3AccessGrantsConfigurationSchema,
  type QueryResultsS3AccessGrantsConfiguration,
} from "./query-results-s3-access-grants-configuration.js";
import { resultConfigurationSchema, type ResultConfiguration } from "./result-configuration.js";
import { systemTableStatusSchema, type SystemTableStatus } from "./system-table-status.js";

export type WorkGroupConfiguration = {
  resultConfiguration?: ResultConfiguration;
  managedQueryResultsConfiguration?: ManagedQueryResultsConfiguration;
  /**
   * If set to "true", the settings for the workgroup override client-side settings. If set to
   * "false", client-side settings are used. This property is not required for Apache Spark enabled
   * workgroups. For more information, see Workgroup Settings Override Client-Side Settings.
   */
  enforceWorkGroupConfiguration?: boolean;
  /** Indicates that the Amazon CloudWatch metrics are enabled for the workgroup. */
  publishCloudWatchMetricsEnabled?: boolean;
  /**
   * The upper data usage limit (cutoff) for the amount of bytes a single query in a workgroup is
   * allowed to scan.
   */
  bytesScannedCutoffPerQuery?: number;
  /**
   * If set to true, allows members assigned to a workgroup to reference Amazon S3 Requester Pays
   * buckets in queries. If set to false, workgroup members cannot query data from Requester Pays
   * buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default
   * is false. For more information about Requester Pays buckets, see Requester Pays Buckets in the
   * Amazon Simple Storage Service Developer Guide.
   */
  requesterPaysEnabled?: boolean;
  engineVersion?: EngineVersion;
  /** Specifies a user defined JSON string that is passed to the notebook engine. */
  additionalConfiguration?: string;
  /**
   * The ARN of the execution role used to access user resources for Spark sessions and IAM Identity
   * Center enabled workgroups. This property applies only to Spark enabled workgroups and IAM
   * Identity Center enabled workgroups. The property is required for IAM Identity Center enabled
   * workgroups.
   */
  executionRole?: string;
  monitoringConfiguration?: MonitoringConfiguration;
  engineConfiguration?: EngineConfiguration;
  customerContentEncryptionConfiguration?: CustomerContentEncryptionConfiguration;
  /**
   * Enforces a minimal level of encryption for the workgroup for query and calculation results that
   * are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum
   * level set by the administrator or higher when they submit queries. The
   * EnforceWorkGroupConfiguration setting takes precedence over the
   * EnableMinimumEncryptionConfiguration flag. This means that if EnforceWorkGroupConfiguration is
   * true, the EnableMinimumEncryptionConfiguration flag is ignored, and the workgroup configuration
   * for encryption is used.
   */
  enableMinimumEncryptionConfiguration?: boolean;
  identityCenterConfiguration?: IdentityCenterConfiguration;
  queryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
  /**
   * The read-only enablement status of each system table for the account. This field is returned by
   * GetWorkGroup and is ignored on write.
   */
  systemTableStatuses?: SystemTableStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workGroupConfigurationSchema: Schema<WorkGroupConfiguration> = s.object<WorkGroupConfiguration>(
  {
    resultConfiguration: s.optional(s.lazy(() => resultConfigurationSchema)),
    managedQueryResultsConfiguration: s.optional(s.lazy(() => managedQueryResultsConfigurationSchema)),
    enforceWorkGroupConfiguration: s.optional(s.boolean()),
    publishCloudWatchMetricsEnabled: s.optional(s.boolean()),
    bytesScannedCutoffPerQuery: s.optional(s.int()),
    requesterPaysEnabled: s.optional(s.boolean()),
    engineVersion: s.optional(s.lazy(() => engineVersionSchema)),
    additionalConfiguration: s.optional(s.string()),
    executionRole: s.optional(s.string()),
    monitoringConfiguration: s.optional(s.lazy(() => monitoringConfigurationSchema)),
    engineConfiguration: s.optional(s.lazy(() => engineConfigurationSchema)),
    customerContentEncryptionConfiguration: s.optional(
      s.lazy(() => customerContentEncryptionConfigurationSchema),
    ),
    enableMinimumEncryptionConfiguration: s.optional(s.boolean()),
    identityCenterConfiguration: s.optional(s.lazy(() => identityCenterConfigurationSchema)),
    queryResultsS3AccessGrantsConfiguration: s.optional(
      s.lazy(() => queryResultsS3AccessGrantsConfigurationSchema),
    ),
    systemTableStatuses: s.optional(s.array(s.lazy(() => systemTableStatusSchema))),
    _keysMap: {
      resultConfiguration: "ResultConfiguration",
      managedQueryResultsConfiguration: "ManagedQueryResultsConfiguration",
      enforceWorkGroupConfiguration: "EnforceWorkGroupConfiguration",
      publishCloudWatchMetricsEnabled: "PublishCloudWatchMetricsEnabled",
      bytesScannedCutoffPerQuery: "BytesScannedCutoffPerQuery",
      requesterPaysEnabled: "RequesterPaysEnabled",
      engineVersion: "EngineVersion",
      additionalConfiguration: "AdditionalConfiguration",
      executionRole: "ExecutionRole",
      monitoringConfiguration: "MonitoringConfiguration",
      engineConfiguration: "EngineConfiguration",
      customerContentEncryptionConfiguration: "CustomerContentEncryptionConfiguration",
      enableMinimumEncryptionConfiguration: "EnableMinimumEncryptionConfiguration",
      identityCenterConfiguration: "IdentityCenterConfiguration",
      queryResultsS3AccessGrantsConfiguration: "QueryResultsS3AccessGrantsConfiguration",
      systemTableStatuses: "SystemTableStatuses",
    },
  },
  { additionalProperties: s.json() },
);
