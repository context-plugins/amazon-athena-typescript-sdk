import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EngineVersion = {
  /**
   * The engine version requested by the user. Possible values are determined by the output of
   * ListEngineVersions, including AUTO. The default is AUTO.
   */
  selectedEngineVersion?: string;
  /**
   * Read only. The engine version on which the query runs. If the user requests a valid engine
   * version other than Auto, the effective engine version is the same as the engine version that
   * the user requested. If the user requests Auto, the effective engine version is chosen by
   * Athena. When a request to update the engine version is made by a CreateWorkGroup or
   * UpdateWorkGroup operation, the EffectiveEngineVersion field is ignored.
   */
  effectiveEngineVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engineVersionSchema: Schema<EngineVersion> = s.object<EngineVersion>(
  {
    selectedEngineVersion: s.optional(s.string()),
    effectiveEngineVersion: s.optional(s.string()),
    _keysMap: {
      selectedEngineVersion: "SelectedEngineVersion",
      effectiveEngineVersion: "EffectiveEngineVersion",
    },
  },
  { additionalProperties: s.json() },
);
