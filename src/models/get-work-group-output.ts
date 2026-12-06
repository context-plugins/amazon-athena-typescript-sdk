import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workGroupSchema, type WorkGroup } from "./work-group.js";

export type GetWorkGroupOutput = {
  workGroup?: WorkGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkGroupOutputSchema: Schema<GetWorkGroupOutput> = s.object<GetWorkGroupOutput>(
  {
    workGroup: s.optional(s.lazy(() => workGroupSchema)),
    _keysMap: {
      workGroup: "WorkGroup",
    },
  },
  { additionalProperties: s.json() },
);
