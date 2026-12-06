import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineConfigurationSchema, type EngineConfiguration } from "./engine-configuration.js";
import { queryExecutionContextSchema, type QueryExecutionContext } from "./query-execution-context.js";
import { resultConfigurationSchema, type ResultConfiguration } from "./result-configuration.js";
import {
  resultReuseConfigurationSchema,
  type ResultReuseConfiguration,
} from "./result-reuse-configuration.js";

export type StartQueryExecutionInput = {
  /** The SQL query statements to be executed. */
  queryString: string;
  /**
   * A unique case-sensitive string used to ensure the request to create the query is idempotent
   * (executes only once). If another StartQueryExecution request is received, the same response is
   * returned and another query is not created. An error is returned if a parameter, such as
   * QueryString, has changed. A call to StartQueryExecution that uses a previous client request
   * token returns the same QueryExecutionId even if the requester doesn't have permission on the
   * tables specified in QueryString. This token is listed as not required because Amazon Web
   * Services SDKs (for example the Amazon Web Services
   */
  clientRequestToken?: string;
  queryExecutionContext?: QueryExecutionContext;
  resultConfiguration?: ResultConfiguration;
  /** The name of the workgroup in which the query is being started. */
  workGroup?: string;
  /**
   * A list of values for the parameters in a query. The values are applied sequentially to the
   * parameters in the query in the order in which the parameters occur.
   */
  executionParameters?: string[];
  resultReuseConfiguration?: ResultReuseConfiguration;
  engineConfiguration?: EngineConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startQueryExecutionInputSchema: Schema<StartQueryExecutionInput> =
  s.object<StartQueryExecutionInput>(
    {
      queryString: s.string(),
      clientRequestToken: s.optional(s.string()),
      queryExecutionContext: s.optional(s.lazy(() => queryExecutionContextSchema)),
      resultConfiguration: s.optional(s.lazy(() => resultConfigurationSchema)),
      workGroup: s.optional(s.string()),
      executionParameters: s.optional(s.array(s.string())),
      resultReuseConfiguration: s.optional(s.lazy(() => resultReuseConfigurationSchema)),
      engineConfiguration: s.optional(s.lazy(() => engineConfigurationSchema)),
      _keysMap: {
        queryString: "QueryString",
        clientRequestToken: "ClientRequestToken",
        queryExecutionContext: "QueryExecutionContext",
        resultConfiguration: "ResultConfiguration",
        workGroup: "WorkGroup",
        executionParameters: "ExecutionParameters",
        resultReuseConfiguration: "ResultReuseConfiguration",
        engineConfiguration: "EngineConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
