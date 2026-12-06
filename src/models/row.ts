import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datumSchema, type Datum } from "./datum.js";

export type Row = {
  /** The data that populates a row in a query result table. */
  data?: Datum[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rowSchema: Schema<Row> = s.object<Row>(
  {
    data: s.optional(s.array(s.lazy(() => datumSchema))),
    _keysMap: {
      data: "Data",
    },
  },
  { additionalProperties: s.json() },
);
