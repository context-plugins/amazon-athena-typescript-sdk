import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateCapacityReservationInput = {
  /** The number of requested data processing units. */
  targetDpus: number;
  /** The name of the capacity reservation to create. */
  name: string;
  /** The tags for the capacity reservation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityReservationInputSchema: Schema<CreateCapacityReservationInput> =
  s.object<CreateCapacityReservationInput>(
    {
      targetDpus: s.int(),
      name: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        targetDpus: "TargetDpus",
        name: "Name",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
