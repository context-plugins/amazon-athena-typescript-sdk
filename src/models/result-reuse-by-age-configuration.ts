import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResultReuseByAgeConfiguration = {
  /**
   * True if previous query results can be reused when the query is run; otherwise, false. The
   * default is false.
   */
  enabled: boolean;
  /**
   * Specifies, in minutes, the maximum age of a previous query result that Athena should consider
   * for reuse. The default is 60.
   */
  maxAgeInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultReuseByAgeConfigurationSchema: Schema<ResultReuseByAgeConfiguration> =
  s.object<ResultReuseByAgeConfiguration>(
    {
      enabled: s.boolean(),
      maxAgeInMinutes: s.optional(s.int()),
      _keysMap: {
        enabled: "Enabled",
        maxAgeInMinutes: "MaxAgeInMinutes",
      },
    },
    { additionalProperties: s.json() },
  );
