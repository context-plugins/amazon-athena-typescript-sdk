import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aclConfigurationSchema, type AclConfiguration } from "./acl-configuration.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type ResultConfiguration = {
  /**
   * The location in Amazon S3 where your query and calculation results are stored, such as
   * s3://path/to/query/bucket/. To run the query, you must specify the query results location using
   * one of the ways: either for individual queries using either this setting (client-side), or in
   * the workgroup, using WorkGroupConfiguration. If none of them is set, Athena issues an error
   * that no output location is provided. If workgroup settings override client-side settings, then
   * the query uses the settings specified for the workgroup. See
   * WorkGroupConfiguration$EnforceWorkGroupConfiguration.
   */
  outputLocation?: string;
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket
   * specified by ResultConfiguration$OutputLocation. If set, Athena uses the value for
   * ExpectedBucketOwner when it makes Amazon S3 calls to your specified output location. If the
   * ExpectedBucketOwner Amazon Web Services account ID does not match the actual owner of the
   * Amazon S3 bucket, the call fails with a permissions error. This is a client-side setting. If
   * workgroup settings override client-side settings, then the query uses the ExpectedBucketOwner
   * setting that is specified for the workgroup, and also use
   */
  expectedBucketOwner?: string;
  aclConfiguration?: AclConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultConfigurationSchema: Schema<ResultConfiguration> = s.object<ResultConfiguration>(
  {
    outputLocation: s.optional(s.string()),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    expectedBucketOwner: s.optional(s.string()),
    aclConfiguration: s.optional(s.lazy(() => aclConfigurationSchema)),
    _keysMap: {
      outputLocation: "OutputLocation",
      encryptionConfiguration: "EncryptionConfiguration",
      expectedBucketOwner: "ExpectedBucketOwner",
      aclConfiguration: "AclConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
