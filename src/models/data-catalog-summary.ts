import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionTypeSchema, type ConnectionType } from "./connection-type.js";
import {
  statusAmazonAthenaDataCatalogsApiSchema,
  type StatusAmazonAthenaDataCatalogsApi,
} from "./status-amazon-athena-data-catalogs-api.js";
import { typeDataCatalogSummarySchema, type TypeDataCatalogSummary } from "./type-data-catalog-summary.js";

export type DataCatalogSummary = {
  /**
   * The name of the data catalog. The catalog name is unique for the Amazon Web Services account
   * and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The
   * remainder of the length constraint of 256 is reserved for use by Athena.
   */
  catalogName?: string;
  /** The data catalog type. */
  type?: TypeDataCatalogSummary;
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

export const dataCatalogSummarySchema: Schema<DataCatalogSummary> = s.object<DataCatalogSummary>(
  {
    catalogName: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeDataCatalogSummarySchema)),
    status: s.optional(s.lazy(() => statusAmazonAthenaDataCatalogsApiSchema)),
    connectionType: s.optional(s.lazy(() => connectionTypeSchema)),
    error: s.optional(s.string()),
    _keysMap: {
      catalogName: "CatalogName",
      type: "Type",
      status: "Status",
      connectionType: "ConnectionType",
      error: "Error",
    },
  },
  { additionalProperties: s.json() },
);
