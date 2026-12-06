import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { athenaErrorSchema, type AthenaError } from "./athena-error.js";
import {
  stateAmazonAthenaQueryExecutionsApiSchema,
  type StateAmazonAthenaQueryExecutionsApi,
} from "./state-amazon-athena-query-executions-api.js";

export type QueryExecutionStatus = {
  /**
   * The state of query execution. QUEUED indicates that the query has been submitted to the
   * service, and Athena will execute the query as soon as resources are available. RUNNING
   * indicates that the query is in execution phase. SUCCEEDED indicates that the query completed
   * without errors. FAILED indicates that the query experienced an error and did not complete
   * processing. CANCELLED indicates that a user input interrupted query execution. For queries that
   * experience certain transient errors, the state transitions from RUNNING back to QUEUED. The
   * FAILED state is always terminal with no automatic retr
   */
  state?: StateAmazonAthenaQueryExecutionsApi;
  /** Further detail about the status of the query. */
  stateChangeReason?: string;
  /** The date and time that the query was submitted. */
  submissionDateTime?: Date;
  /** The date and time that the query completed. */
  completionDateTime?: Date;
  athenaError?: AthenaError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryExecutionStatusSchema: Schema<QueryExecutionStatus> = s.object<QueryExecutionStatus>(
  {
    state: s.optional(s.lazy(() => stateAmazonAthenaQueryExecutionsApiSchema)),
    stateChangeReason: s.optional(s.string()),
    submissionDateTime: s.optional(s.dateTime()),
    completionDateTime: s.optional(s.dateTime()),
    athenaError: s.optional(s.lazy(() => athenaErrorSchema)),
    _keysMap: {
      state: "State",
      stateChangeReason: "StateChangeReason",
      submissionDateTime: "SubmissionDateTime",
      completionDateTime: "CompletionDateTime",
      athenaError: "AthenaError",
    },
  },
  { additionalProperties: s.json() },
);
