import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineConfigurationSchema, type EngineConfiguration } from "./engine-configuration.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type StartSessionRequest = {
  /** The session description. */
  description?: string;
  /** The workgroup to which the session belongs. */
  workGroup: string;
  engineConfiguration: EngineConfiguration;
  /**
   * The ARN of the execution role used to access user resources for Spark sessions and Identity
   * Center enabled workgroups. This property applies only to Spark enabled workgroups and Identity
   * Center enabled workgroups.
   */
  executionRole?: string;
  monitoringConfiguration?: MonitoringConfiguration;
  /**
   * The notebook version. This value is supplied automatically for notebook sessions in the Athena
   * console and is not required for programmatic session access. The only valid notebook version is
   * Athena notebook version 1. If you specify a value for NotebookVersion, you must also specify a
   * value for NotebookId. See EngineConfiguration$AdditionalConfigs.
   */
  notebookVersion?: string;
  /** The idle timeout in minutes for the session. */
  sessionIdleTimeoutInMinutes?: number;
  /**
   * A unique case-sensitive string used to ensure the request to create the session is idempotent
   * (executes only once). If another StartSessionRequest is received, the same response is returned
   * and another session is not created. If a parameter has changed, an error is returned. This
   * token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web
   * Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web
   * Services SDK or the Amazon Web Services CLI, you must provide this token or the action will
   * fail.
   */
  clientRequestToken?: string;
  /** A list of comma separated tags to add to the session that is created. */
  tags?: Tag[];
  /** Copies the tags from the Workgroup to the Session when. */
  copyWorkGroupTags?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSessionRequestSchema: Schema<StartSessionRequest> = s.object<StartSessionRequest>(
  {
    description: s.optional(s.string()),
    workGroup: s.string(),
    engineConfiguration: engineConfigurationSchema,
    executionRole: s.optional(s.string()),
    monitoringConfiguration: s.optional(s.lazy(() => monitoringConfigurationSchema)),
    notebookVersion: s.optional(s.string()),
    sessionIdleTimeoutInMinutes: s.optional(s.int()),
    clientRequestToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    copyWorkGroupTags: s.optional(s.boolean()),
    _keysMap: {
      description: "Description",
      workGroup: "WorkGroup",
      engineConfiguration: "EngineConfiguration",
      executionRole: "ExecutionRole",
      monitoringConfiguration: "MonitoringConfiguration",
      notebookVersion: "NotebookVersion",
      sessionIdleTimeoutInMinutes: "SessionIdleTimeoutInMinutes",
      clientRequestToken: "ClientRequestToken",
      tags: "Tags",
      copyWorkGroupTags: "CopyWorkGroupTags",
    },
  },
  { additionalProperties: s.json() },
);
