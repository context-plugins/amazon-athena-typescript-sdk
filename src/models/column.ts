import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Column = {
  /** The name of the column. */
  name: string;
  /** The data type of the column. */
  type?: string;
  /** Optional information about the column. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnSchema: Schema<Column> = s.object<Column>(
  {
    name: s.string(),
    type: s.optional(s.string()),
    comment: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      type: "Type",
      comment: "Comment",
    },
  },
  { additionalProperties: s.json() },
);
