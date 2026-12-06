import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Unsupported constraint. This value always shows as UNKNOWN. */
export const Nullable = {
  NotNull: "NOT_NULL",
  Nullable: "NULLABLE",
  Unknown: "UNKNOWN",
} as const;
export type Nullable = (typeof Nullable)[keyof typeof Nullable] | (string & {});

export const nullableSchema: EnumSchema<Nullable> = s.enumOf<Nullable>(Nullable);
