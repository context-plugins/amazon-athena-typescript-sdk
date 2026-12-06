import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AthenaError = {
  /**
   * An integer value that specifies the category of a query failure error. The following list shows
   * the category for each integer value. 1 - System 2 - User 3 - Other
   */
  errorCategory?: number;
  /**
   * An integer value that provides specific information about an Athena query error. For the
   * meaning of specific values, see the Error Type Reference in the Amazon Athena User Guide.
   */
  errorType?: number;
  /** True if the query might succeed if resubmitted. */
  retryable?: boolean;
  /** Contains a short description of the error that occurred. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const athenaErrorSchema: Schema<AthenaError> = s.object<AthenaError>(
  {
    errorCategory: s.optional(s.int()),
    errorType: s.optional(s.int()),
    retryable: s.optional(s.boolean()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      errorCategory: "ErrorCategory",
      errorType: "ErrorType",
      retryable: "Retryable",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
