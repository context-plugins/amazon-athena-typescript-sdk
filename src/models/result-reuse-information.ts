import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResultReuseInformation = {
  /**
   * True if a previous query result was reused; false if the result was generated from a new run of
   * the query.
   */
  reusedPreviousResult: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultReuseInformationSchema: Schema<ResultReuseInformation> = s.object<ResultReuseInformation>(
  {
    reusedPreviousResult: s.boolean(),
    _keysMap: {
      reusedPreviousResult: "ReusedPreviousResult",
    },
  },
  { additionalProperties: s.json() },
);
