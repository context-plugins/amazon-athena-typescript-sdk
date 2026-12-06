import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionStatistics = {
  /** The data processing unit execution time for a session in milliseconds. */
  dpuExecutionInMillis?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionStatisticsSchema: Schema<SessionStatistics> = s.object<SessionStatistics>(
  {
    dpuExecutionInMillis: s.optional(s.int()),
    _keysMap: {
      dpuExecutionInMillis: "DpuExecutionInMillis",
    },
  },
  { additionalProperties: s.json() },
);
