import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeUpdateDataCatalogInputSchema,
  type TypeUpdateDataCatalogInput,
} from "./type-update-data-catalog-input.js";

export type UpdateDataCatalogInput = {
  /**
   * The name of the data catalog to update. The catalog name must be unique for the Amazon Web
   * Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen
   * characters. The remainder of the length constraint of 256 is reserved for use by Athena.
   */
  name: string;
  /**
   * Specifies the type of data catalog to update. Specify LAMBDA for a federated catalog, HIVE for
   * an external hive metastore, or GLUE for an Glue Data Catalog.
   */
  type: TypeUpdateDataCatalogInput;
  /** New or modified text that describes the data catalog. */
  description?: string;
  /**
   * Specifies the Lambda function or functions to use for updating the data catalog. This is a
   * mapping whose values depend on the catalog type. For the HIVE data catalog type, use the
   * following syntax. The metadata-function parameter is required. The sdk-version parameter is
   * optional and defaults to the currently supported version. metadata-function=lambda_arn,
   * sdk-version=version_number For the LAMBDA data catalog type, use one of the following sets of
   * required parameters, but not both. If you have one Lambda function that processes metadata and
   * another for reading the actual data, use the follow
   */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDataCatalogInputSchema: Schema<UpdateDataCatalogInput> = s.object<UpdateDataCatalogInput>(
  {
    name: s.string(),
    type: typeUpdateDataCatalogInputSchema,
    description: s.optional(s.string()),
    parameters: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      type: "Type",
      description: "Description",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
