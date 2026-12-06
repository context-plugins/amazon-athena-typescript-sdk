import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { typeSchema, type Type } from "./type.js";

export type CreateDataCatalogInput = {
  /**
   * The name of the data catalog to create. The catalog name must be unique for the Amazon Web
   * Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen
   * characters. The remainder of the length constraint of 256 is reserved for use by Athena. For
   * FEDERATED type the catalog name has following considerations and limits: The catalog name
   * allows special characters such as _ , \@ , \ , - . These characters are replaced with a hyphen
   * (-) when creating the CFN Stack Name and with an underscore (_) when creating the Lambda
   * Function and Glue Connection Name. The catalog name
   */
  name: string;
  /**
   * The type of data catalog to create: LAMBDA for a federated catalog, GLUE for an Glue Data
   * Catalog, and HIVE for an external Apache Hive metastore. FEDERATED is a federated catalog for
   * which Athena creates the connection and the Lambda function for you based on the parameters
   * that you pass. For FEDERATED type, we do not support IAM identity center.
   */
  type: Type;
  /** A description of the data catalog to be created. */
  description?: string;
  /**
   * Specifies the Lambda function or functions to use for creating the data catalog. This is a
   * mapping whose values depend on the catalog type. For the HIVE data catalog type, use the
   * following syntax. The metadata-function parameter is required. The sdk-version parameter is
   * optional and defaults to the currently supported version. metadata-function=lambda_arn,
   * sdk-version=version_number For the LAMBDA data catalog type, use one of the following sets of
   * required parameters, but not both. If you have one Lambda function that processes metadata and
   * another for reading the actual data, use the follow
   */
  parameters?: Record<string, string>;
  /**
   * A list of comma separated tags to add to the data catalog that is created. All the resources
   * that are created by the CreateDataCatalog API operation with FEDERATED type will have the tag
   * federated_athena_datacatalog="true". This includes the CFN Stack, Glue Connection, Athena
   * DataCatalog, and all the resources created as part of the CFN Stack (Lambda Function, IAM
   * policies/roles).
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataCatalogInputSchema: Schema<CreateDataCatalogInput> = s.object<CreateDataCatalogInput>(
  {
    name: s.string(),
    type: typeSchema,
    description: s.optional(s.string()),
    parameters: s.optional(s.record(s.string(), s.string())),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      type: "Type",
      description: "Description",
      parameters: "Parameters",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
