import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWorkGroupInput = {
  /** The name of the workgroup. */
  workGroup: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkGroupInputSchema: Schema<GetWorkGroupInput> = s.object<GetWorkGroupInput>(
  {
    workGroup: s.string(),
    _keysMap: {
      workGroup: "WorkGroup",
    },
  },
  { additionalProperties: s.json() },
);
