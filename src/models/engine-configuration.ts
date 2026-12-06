import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { classificationSchema, type Classification } from "./classification.js";

export type EngineConfiguration = {
  /**
   * The number of DPUs to use for the coordinator. A coordinator is a special executor that
   * orchestrates processing work and manages other executors in a notebook session. The default is
   * 1.
   */
  coordinatorDpuSize?: number;
  /** The maximum number of DPUs that can run concurrently. */
  maxConcurrentDpus?: number;
  /**
   * The default number of DPUs to use for executors. An executor is the smallest unit of compute
   * that a notebook session can request from Athena. The default is 1.
   */
  defaultExecutorDpuSize?: number;
  /**
   * Contains additional notebook engine MAP parameter mappings in the form of key-value pairs. To
   * specify an Athena notebook that the Jupyter server will download and serve, specify a value for
   * the StartSessionRequest$NotebookVersion field, and then add a key named NotebookId to
   * AdditionalConfigs that has the value of the Athena notebook ID.
   */
  additionalConfigs?: Record<string, string>;
  /**
   * Specifies custom jar files and Spark properties for use cases like cluster encryption, table
   * formats, and general Spark tuning.
   */
  sparkProperties?: Record<string, string>;
  /** The configuration classifications that can be specified for the engine. */
  classifications?: Classification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engineConfigurationSchema: Schema<EngineConfiguration> = s.object<EngineConfiguration>(
  {
    coordinatorDpuSize: s.optional(s.int()),
    maxConcurrentDpus: s.optional(s.int()),
    defaultExecutorDpuSize: s.optional(s.int()),
    additionalConfigs: s.optional(s.record(s.string(), s.string())),
    sparkProperties: s.optional(s.record(s.string(), s.string())),
    classifications: s.optional(s.array(s.lazy(() => classificationSchema))),
    _keysMap: {
      coordinatorDpuSize: "CoordinatorDpuSize",
      maxConcurrentDpus: "MaxConcurrentDpus",
      defaultExecutorDpuSize: "DefaultExecutorDpuSize",
      additionalConfigs: "AdditionalConfigs",
      sparkProperties: "SparkProperties",
      classifications: "Classifications",
    },
  },
  { additionalProperties: s.json() },
);
