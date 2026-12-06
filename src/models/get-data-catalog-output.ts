import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCatalogSchema, type DataCatalog } from "./data-catalog.js";

export type GetDataCatalogOutput = {
  dataCatalog?: DataCatalog;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataCatalogOutputSchema: Schema<GetDataCatalogOutput> = s.object<GetDataCatalogOutput>(
  {
    dataCatalog: s.optional(s.lazy(() => dataCatalogSchema)),
    _keysMap: {
      dataCatalog: "DataCatalog",
    },
  },
  { additionalProperties: s.json() },
);
