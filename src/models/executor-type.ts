import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of executor used for the application (COORDINATOR, GATEWAY, or WORKER). */
export const ExecutorType = {
  Coordinator: "COORDINATOR",
  Gateway: "GATEWAY",
  Worker: "WORKER",
} as const;
export type ExecutorType = (typeof ExecutorType)[keyof typeof ExecutorType] | (string & {});

export const executorTypeSchema: EnumSchema<ExecutorType> = s.enumOf<ExecutorType>(ExecutorType);
