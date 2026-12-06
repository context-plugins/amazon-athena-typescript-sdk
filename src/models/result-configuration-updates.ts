import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aclConfigurationSchema, type AclConfiguration } from "./acl-configuration.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type ResultConfigurationUpdates = {
  /**
   * The location in Amazon S3 where your query and calculation results are stored, such as
   * s3://path/to/query/bucket/. If workgroup settings override client-side settings, then the query
   * uses the location for the query results and the encryption configuration that are specified for
   * the workgroup. The "workgroup settings override" is specified in EnforceWorkGroupConfiguration
   * (true/false) in the WorkGroupConfiguration. See
   * WorkGroupConfiguration$EnforceWorkGroupConfiguration.
   */
  outputLocation?: string;
  /**
   * If set to "true", indicates that the previously-specified query results location (also known as
   * a client-side setting) for queries in this workgroup should be ignored and set to null. If set
   * to "false" or not set, and a value is present in the OutputLocation in
   * ResultConfigurationUpdates (the client-side setting), the OutputLocation in the workgroup's
   * ResultConfiguration will be updated with the new value. For more information, see Workgroup
   * Settings Override Client-Side Settings.
   */
  removeOutputLocation?: boolean;
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * If set to "true", indicates that the previously-specified encryption configuration (also known
   * as the client-side setting) for queries in this workgroup should be ignored and set to null. If
   * set to "false" or not set, and a value is present in the EncryptionConfiguration in
   * ResultConfigurationUpdates (the client-side setting), the EncryptionConfiguration in the
   * workgroup's ResultConfiguration will be updated with the new value. For more information, see
   * Workgroup Settings Override Client-Side Settings.
   */
  removeEncryptionConfiguration?: boolean;
  /**
   * The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket
   * specified by ResultConfiguration$OutputLocation. If set, Athena uses the value for
   * ExpectedBucketOwner when it makes Amazon S3 calls to your specified output location. If the
   * ExpectedBucketOwner Amazon Web Services account ID does not match the actual owner of the
   * Amazon S3 bucket, the call fails with a permissions error. If workgroup settings override
   * client-side settings, then the query uses the ExpectedBucketOwner setting that is specified for
   * the workgroup, and also uses the location for storing quer
   */
  expectedBucketOwner?: string;
  /**
   * If set to "true", removes the Amazon Web Services account ID previously specified for
   * ResultConfiguration$ExpectedBucketOwner. If set to "false" or not set, and a value is present
   * in the ExpectedBucketOwner in ResultConfigurationUpdates (the client-side setting), the
   * ExpectedBucketOwner in the workgroup's ResultConfiguration is updated with the new value. For
   * more information, see Workgroup Settings Override Client-Side Settings.
   */
  removeExpectedBucketOwner?: boolean;
  aclConfiguration?: AclConfiguration;
  /**
   * If set to true, indicates that the previously-specified ACL configuration for queries in this
   * workgroup should be ignored and set to null. If set to false or not set, and a value is present
   * in the AclConfiguration of ResultConfigurationUpdates, the AclConfiguration in the workgroup's
   * ResultConfiguration is updated with the new value. For more information, see Workgroup Settings
   * Override Client-Side Settings.
   */
  removeAclConfiguration?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultConfigurationUpdatesSchema: Schema<ResultConfigurationUpdates> =
  s.object<ResultConfigurationUpdates>(
    {
      outputLocation: s.optional(s.string()),
      removeOutputLocation: s.optional(s.boolean()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      removeEncryptionConfiguration: s.optional(s.boolean()),
      expectedBucketOwner: s.optional(s.string()),
      removeExpectedBucketOwner: s.optional(s.boolean()),
      aclConfiguration: s.optional(s.lazy(() => aclConfigurationSchema)),
      removeAclConfiguration: s.optional(s.boolean()),
      _keysMap: {
        outputLocation: "OutputLocation",
        removeOutputLocation: "RemoveOutputLocation",
        encryptionConfiguration: "EncryptionConfiguration",
        removeEncryptionConfiguration: "RemoveEncryptionConfiguration",
        expectedBucketOwner: "ExpectedBucketOwner",
        removeExpectedBucketOwner: "RemoveExpectedBucketOwner",
        aclConfiguration: "AclConfiguration",
        removeAclConfiguration: "RemoveAclConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
