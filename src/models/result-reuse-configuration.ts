import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultReuseByAgeConfigurationSchema,
  type ResultReuseByAgeConfiguration,
} from "./result-reuse-by-age-configuration.js";

export type ResultReuseConfiguration = {
  resultReuseByAgeConfiguration?: ResultReuseByAgeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultReuseConfigurationSchema: Schema<ResultReuseConfiguration> =
  s.object<ResultReuseConfiguration>(
    {
      resultReuseByAgeConfiguration: s.optional(s.lazy(() => resultReuseByAgeConfigurationSchema)),
      _keysMap: {
        resultReuseByAgeConfiguration: "ResultReuseByAgeConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
