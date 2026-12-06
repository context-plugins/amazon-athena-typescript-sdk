import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executorStateSchema, type ExecutorState } from "./executor-state.js";
import { executorTypeSchema, type ExecutorType } from "./executor-type.js";

export type ExecutorsSummary = {
  /** The UUID of the executor. */
  executorId: string;
  /** The type of executor used for the application (COORDINATOR, GATEWAY, or WORKER). */
  executorType?: ExecutorType;
  /** The date and time that the executor started. */
  startDateTime?: number;
  /** The date and time that the executor was terminated. */
  terminationDateTime?: number;
  /**
   * The processing state of the executor. A description of each state follows. CREATING - The
   * executor is being started, including acquiring resources. CREATED - The executor has been
   * started. REGISTERED - The executor has been registered. TERMINATING - The executor is in the
   * process of shutting down. TERMINATED - The executor is no longer running. FAILED - Due to a
   * failure, the executor is no longer running.
   */
  executorState?: ExecutorState;
  /**
   * The smallest unit of compute that a session can request from Athena. Size is measured in data
   * processing unit (DPU) values, a relative measure of processing power.
   */
  executorSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executorsSummarySchema: Schema<ExecutorsSummary> = s.object<ExecutorsSummary>(
  {
    executorId: s.string(),
    executorType: s.optional(s.lazy(() => executorTypeSchema)),
    startDateTime: s.optional(s.int()),
    terminationDateTime: s.optional(s.int()),
    executorState: s.optional(s.lazy(() => executorStateSchema)),
    executorSize: s.optional(s.int()),
    _keysMap: {
      executorId: "ExecutorId",
      executorType: "ExecutorType",
      startDateTime: "StartDateTime",
      terminationDateTime: "TerminationDateTime",
      executorState: "ExecutorState",
      executorSize: "ExecutorSize",
    },
  },
  { additionalProperties: s.json() },
);
