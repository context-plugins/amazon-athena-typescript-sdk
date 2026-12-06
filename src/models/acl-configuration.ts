import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AclConfiguration = {
  /**
   * The Amazon S3 canned ACL that Athena should specify when storing query results, including data
   * files inserted by Athena as the result of statements like CTAS or INSERT INTO. Currently the
   * only supported canned ACL is BUCKET_OWNER_FULL_CONTROL. If a query runs in a workgroup and the
   * workgroup overrides client-side settings, then the Amazon S3 canned ACL specified in the
   * workgroup's settings is used for all queries that run in the workgroup. For more information
   * about Amazon S3 canned ACLs, see Canned ACL in the Amazon S3 User Guide.
   *
   * @default "BUCKET_OWNER_FULL_CONTROL"
   */
  s3AclOption?: "BUCKET_OWNER_FULL_CONTROL";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aclConfigurationSchema: Schema<AclConfiguration> = s.object<AclConfiguration>(
  {
    s3AclOption: s.defaulted(s.literal("BUCKET_OWNER_FULL_CONTROL"), "BUCKET_OWNER_FULL_CONTROL"),
    _keysMap: {
      s3AclOption: "S3AclOption",
    },
  },
  { additionalProperties: s.json() },
);
