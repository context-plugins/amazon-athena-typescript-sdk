import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationDpuSizes = {
  /** The name of the supported application runtime (for example, Athena notebook version 1). */
  applicationRuntimeId?: string;
  /** A list of the supported DPU sizes that the application runtime supports. */
  supportedDpuSizes?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationDpuSizesSchema: Schema<ApplicationDpuSizes> = s.object<ApplicationDpuSizes>(
  {
    applicationRuntimeId: s.optional(s.string()),
    supportedDpuSizes: s.optional(s.array(s.int())),
    _keysMap: {
      applicationRuntimeId: "ApplicationRuntimeId",
      supportedDpuSizes: "SupportedDPUSizes",
    },
  },
  { additionalProperties: s.json() },
);
