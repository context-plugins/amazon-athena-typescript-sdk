import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryStagePlanNodeSchema, type QueryStagePlanNode } from "./query-stage-plan-node.js";

export type QueryStage = {
  /** The identifier for a stage. */
  stageId?: number;
  /** State of the stage after query execution. */
  state?: string;
  /** The number of bytes output from the stage after execution. */
  outputBytes?: number;
  /** The number of rows output from the stage after execution. */
  outputRows?: number;
  /** The number of bytes input into the stage for execution. */
  inputBytes?: number;
  /** The number of rows input into the stage for execution. */
  inputRows?: number;
  /** Time taken to execute this stage. */
  executionTime?: number;
  queryStagePlan?: QueryStagePlanNode;
  /** List of sub query stages that form this stage execution plan. */
  subStages?: QueryStage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStageSchema: Schema<QueryStage> = s.object<QueryStage>(
  {
    stageId: s.optional(s.int()),
    state: s.optional(s.string()),
    outputBytes: s.optional(s.int()),
    outputRows: s.optional(s.int()),
    inputBytes: s.optional(s.int()),
    inputRows: s.optional(s.int()),
    executionTime: s.optional(s.int()),
    queryStagePlan: s.optional(s.lazy(() => queryStagePlanNodeSchema)),
    subStages: s.optional(s.array(s.lazy(() => queryStageSchema))),
    _keysMap: {
      stageId: "StageId",
      state: "State",
      outputBytes: "OutputBytes",
      outputRows: "OutputRows",
      inputBytes: "InputBytes",
      inputRows: "InputRows",
      executionTime: "ExecutionTime",
      queryStagePlan: "QueryStagePlan",
      subStages: "SubStages",
    },
  },
  { additionalProperties: s.json() },
);
