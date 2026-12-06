import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWorkGroupInput = {
  /** The unique name of the workgroup to delete. */
  workGroup: string;
  /**
   * The option to delete the workgroup and its contents even if the workgroup contains any named
   * queries, query executions, or notebooks.
   */
  recursiveDeleteOption?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWorkGroupInputSchema: Schema<DeleteWorkGroupInput> = s.object<DeleteWorkGroupInput>(
  {
    workGroup: s.string(),
    recursiveDeleteOption: s.optional(s.boolean()),
    _keysMap: {
      workGroup: "WorkGroup",
      recursiveDeleteOption: "RecursiveDeleteOption",
    },
  },
  { additionalProperties: s.json() },
);
