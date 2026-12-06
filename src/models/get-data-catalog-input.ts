import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDataCatalogInput = {
  /** The name of the data catalog to return. */
  name: string;
  /** The name of the workgroup. Required if making an IAM Identity Center request. */
  workGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataCatalogInputSchema: Schema<GetDataCatalogInput> = s.object<GetDataCatalogInput>(
  {
    name: s.string(),
    workGroup: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      workGroup: "WorkGroup",
    },
  },
  { additionalProperties: s.json() },
);
