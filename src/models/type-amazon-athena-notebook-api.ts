import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of notebook. Currently, the only valid type is IPYNB. */
export const TypeAmazonAthenaNotebookApi = {
  Ipynb: "IPYNB",
} as const;
export type TypeAmazonAthenaNotebookApi =
  | (typeof TypeAmazonAthenaNotebookApi)[keyof typeof TypeAmazonAthenaNotebookApi]
  | (string & {});

export const typeAmazonAthenaNotebookApiSchema: EnumSchema<TypeAmazonAthenaNotebookApi> =
  s.enumOf<TypeAmazonAthenaNotebookApi>(TypeAmazonAthenaNotebookApi);
