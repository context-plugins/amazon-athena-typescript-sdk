import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of connection for a FEDERATED data catalog (for example, REDSHIFT, MYSQL, or SQLSERVER).
 * For information about individual connectors, see Available data source connectors.
 */
export const ConnectionType = {
  Dynamodb: "DYNAMODB",
  Mysql: "MYSQL",
  Postgresql: "POSTGRESQL",
  Redshift: "REDSHIFT",
  Oracle: "ORACLE",
  Synapse: "SYNAPSE",
  Sqlserver: "SQLSERVER",
  Db2: "DB2",
  Opensearch: "OPENSEARCH",
  Bigquery: "BIGQUERY",
  Googlecloudstorage: "GOOGLECLOUDSTORAGE",
  Hbase: "HBASE",
  Documentdb: "DOCUMENTDB",
  Cmdb: "CMDB",
  Tpcds: "TPCDS",
  Timestream: "TIMESTREAM",
  Saphana: "SAPHANA",
  Snowflake: "SNOWFLAKE",
  Datalakegen2: "DATALAKEGEN2",
  Db2As400: "DB2AS400",
} as const;
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType] | (string & {});

export const connectionTypeSchema: EnumSchema<ConnectionType> = s.enumOf<ConnectionType>(ConnectionType);
