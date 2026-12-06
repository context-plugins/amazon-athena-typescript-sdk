import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryRuntimeStatisticsRows = {
  /** The number of rows read to execute the query. */
  inputRows?: number;
  /** The number of bytes read to execute the query. */
  inputBytes?: number;
  /** The number of bytes returned by the query. */
  outputBytes?: number;
  /** The number of rows returned by the query. */
  outputRows?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryRuntimeStatisticsRowsSchema: Schema<QueryRuntimeStatisticsRows> =
  s.object<QueryRuntimeStatisticsRows>(
    {
      inputRows: s.optional(s.int()),
      inputBytes: s.optional(s.int()),
      outputBytes: s.optional(s.int()),
      outputRows: s.optional(s.int()),
      _keysMap: {
        inputRows: "InputRows",
        inputBytes: "InputBytes",
        outputBytes: "OutputBytes",
        outputRows: "OutputRows",
      },
    },
    { additionalProperties: s.json() },
  );
