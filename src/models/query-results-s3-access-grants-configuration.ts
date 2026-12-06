import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryResultsS3AccessGrantsConfiguration = {
  /** Specifies whether Amazon S3 access grants are enabled for query results. */
  enableS3AccessGrants: boolean;
  /**
   * When enabled, appends the user ID as an Amazon S3 path prefix to the query result output
   * location.
   */
  createUserLevelPrefix?: boolean;
  /**
   * The authentication type used for Amazon S3 access grants. Currently, only DIRECTORY_IDENTITY is
   * supported.
   *
   * @default "DIRECTORY_IDENTITY"
   */
  authenticationType?: "DIRECTORY_IDENTITY";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryResultsS3AccessGrantsConfigurationSchema: Schema<QueryResultsS3AccessGrantsConfiguration> =
  s.object<QueryResultsS3AccessGrantsConfiguration>(
    {
      enableS3AccessGrants: s.boolean(),
      createUserLevelPrefix: s.optional(s.boolean()),
      authenticationType: s.defaulted(s.literal("DIRECTORY_IDENTITY"), "DIRECTORY_IDENTITY"),
      _keysMap: {
        enableS3AccessGrants: "EnableS3AccessGrants",
        createUserLevelPrefix: "CreateUserLevelPrefix",
        authenticationType: "AuthenticationType",
      },
    },
    { additionalProperties: s.json() },
  );
