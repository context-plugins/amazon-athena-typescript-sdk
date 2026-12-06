import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCatalogSchema, type DataCatalog } from "./data-catalog.js";

export type CreateDataCatalogOutput = {
  dataCatalog?: DataCatalog;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataCatalogOutputSchema: Schema<CreateDataCatalogOutput> =
  s.object<CreateDataCatalogOutput>(
    {
      dataCatalog: s.optional(s.lazy(() => dataCatalogSchema)),
      _keysMap: {
        dataCatalog: "DataCatalog",
      },
    },
    { additionalProperties: s.json() },
  );
