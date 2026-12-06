import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryStagePlanNode = {
  /**
   * Name of the query stage plan that describes the operation this stage is performing as part of
   * query execution.
   */
  name?: string;
  /** Information about the operation this query stage plan node is performing. */
  identifier?: string;
  /**
   * Stage plan information such as name, identifier, sub plans, and remote sources of child plan
   * nodes/
   */
  children?: QueryStagePlanNode[];
  /** Source plan node IDs. */
  remoteSources?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStagePlanNodeSchema: Schema<QueryStagePlanNode> = s.object<QueryStagePlanNode>(
  {
    name: s.optional(s.string()),
    identifier: s.optional(s.string()),
    children: s.optional(s.array(s.lazy(() => queryStagePlanNodeSchema))),
    remoteSources: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      identifier: "Identifier",
      children: "Children",
      remoteSources: "RemoteSources",
    },
  },
  { additionalProperties: s.json() },
);
