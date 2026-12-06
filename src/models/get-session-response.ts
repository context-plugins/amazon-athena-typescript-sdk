import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineConfigurationSchema, type EngineConfiguration } from "./engine-configuration.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import { sessionConfigurationSchema, type SessionConfiguration } from "./session-configuration.js";
import { sessionStatisticsSchema, type SessionStatistics } from "./session-statistics.js";
import { sessionStatusSchema, type SessionStatus } from "./session-status.js";

export type GetSessionResponse = {
  /** The session ID. */
  sessionId?: string;
  /** The session description. */
  description?: string;
  /** The workgroup to which the session belongs. */
  workGroup?: string;
  /**
   * The engine version used by the session (for example, PySpark engine version 3). You can get a
   * list of engine versions by calling ListEngineVersions.
   */
  engineVersion?: string;
  engineConfiguration?: EngineConfiguration;
  /** The notebook version. */
  notebookVersion?: string;
  monitoringConfiguration?: MonitoringConfiguration;
  sessionConfiguration?: SessionConfiguration;
  status?: SessionStatus;
  statistics?: SessionStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionResponseSchema: Schema<GetSessionResponse> = s.object<GetSessionResponse>(
  {
    sessionId: s.optional(s.string()),
    description: s.optional(s.string()),
    workGroup: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    engineConfiguration: s.optional(s.lazy(() => engineConfigurationSchema)),
    notebookVersion: s.optional(s.string()),
    monitoringConfiguration: s.optional(s.lazy(() => monitoringConfigurationSchema)),
    sessionConfiguration: s.optional(s.lazy(() => sessionConfigurationSchema)),
    status: s.optional(s.lazy(() => sessionStatusSchema)),
    statistics: s.optional(s.lazy(() => sessionStatisticsSchema)),
    _keysMap: {
      sessionId: "SessionId",
      description: "Description",
      workGroup: "WorkGroup",
      engineVersion: "EngineVersion",
      engineConfiguration: "EngineConfiguration",
      notebookVersion: "NotebookVersion",
      monitoringConfiguration: "MonitoringConfiguration",
      sessionConfiguration: "SessionConfiguration",
      status: "Status",
      statistics: "Statistics",
    },
  },
  { additionalProperties: s.json() },
);
