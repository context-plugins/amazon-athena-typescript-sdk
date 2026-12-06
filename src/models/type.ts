import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of data catalog to create: LAMBDA for a federated catalog, GLUE for an Glue Data
 * Catalog, and HIVE for an external Apache Hive metastore. FEDERATED is a federated catalog for
 * which Athena creates the connection and the Lambda function for you based on the parameters that
 * you pass. For FEDERATED type, we do not support IAM identity center.
 */
export const Type = {
  Lambda: "LAMBDA",
  Glue: "GLUE",
  Hive: "HIVE",
  Federated: "FEDERATED",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
