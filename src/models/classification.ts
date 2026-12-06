import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Classification = {
  /** The name of the configuration classification. */
  name?: string;
  /** A set of properties specified within a configuration classification. */
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classificationSchema: Schema<Classification> = s.object<Classification>(
  {
    name: s.optional(s.string()),
    properties: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      properties: "Properties",
    },
  },
  { additionalProperties: s.json() },
);
