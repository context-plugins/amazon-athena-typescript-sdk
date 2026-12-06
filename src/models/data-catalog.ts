import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionTypeSchema, type ConnectionType } from "./connection-type.js";
import {
  statusAmazonAthenaDataCatalogsApiSchema,
  type StatusAmazonAthenaDataCatalogsApi,
} from "./status-amazon-athena-data-catalogs-api.js";
import { typeDataCatalogSchema, type TypeDataCatalog } from "./type-data-catalog.js";

export type DataCatalog = {
  /**
   * The name of the data catalog. The catalog name must be unique for the Amazon Web Services
   * account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters.
   * The remainder of the length constraint of 256 is reserved for use by Athena.
   */
  name: string;
  /** An optional description of the data catalog. */
  description?: string;
  /**
   * The type of data catalog to create: LAMBDA for a federated catalog, GLUE for an Glue Data
   * Catalog, and HIVE for an external Apache Hive metastore. FEDERATED is a federated catalog for
   * which Athena creates the connection and the Lambda function for you based on the parameters
   * that you pass.
   */
  type: TypeDataCatalog;
  /**
   * Specifies the Lambda function or functions to use for the data catalog. This is a mapping whose
   * values depend on the catalog type. For the HIVE data catalog type, use the following syntax.
   * The metadata-function parameter is required. The sdk-version parameter is optional and defaults
   * to the currently supported version. metadata-function=lambda_arn, sdk-version=version_number
   * For the LAMBDA data catalog type, use one of the following sets of required parameters, but not
   * both. If you have one Lambda function that processes metadata and another for reading the
   * actual data, use the following synta
   */
  parameters?: Record<string, string>;
  /**
   * The status of the creation or deletion of the data catalog. The LAMBDA, GLUE, and HIVE data
   * catalog types are created synchronously. Their status is either CREATE_COMPLETE or
   * CREATE_FAILED. The FEDERATED data catalog type is created asynchronously. Data catalog creation
   * status: CREATE_IN_PROGRESS: Federated data catalog creation in progress. CREATE_COMPLETE: Data
   * catalog creation complete. CREATE_FAILED: Data catalog could not be created.
   * CREATE_FAILED_CLEANUP_IN_PROGRESS: Federated data catalog creation failed and is being removed.
   * CREATE_FAILED_CLEANUP_COMPLETE: Federated data catalog creati
   */
  status?: StatusAmazonAthenaDataCatalogsApi;
  /**
   * The type of connection for a FEDERATED data catalog (for example, REDSHIFT, MYSQL, or
   * SQLSERVER). For information about individual connectors, see Available data source connectors.
   */
  connectionType?: ConnectionType;
  /** Text of the error that occurred during data catalog creation or deletion. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataCatalogSchema: Schema<DataCatalog> = s.object<DataCatalog>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    type: typeDataCatalogSchema,
    parameters: s.optional(s.record(s.string(), s.string())),
    status: s.optional(s.lazy(() => statusAmazonAthenaDataCatalogsApiSchema)),
    connectionType: s.optional(s.lazy(() => connectionTypeSchema)),
    error: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
      type: "Type",
      parameters: "Parameters",
      status: "Status",
      connectionType: "ConnectionType",
      error: "Error",
    },
  },
  { additionalProperties: s.json() },
);
