export { AmazonAthenaClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { CalculationExecution } from "./resources/calculation-execution.js";
export { CapacityReservationApi } from "./resources/capacity-reservation-api.js";
export { DataCatalogs } from "./resources/data-catalogs.js";
export { Databases } from "./resources/databases.js";
export { NamedQueries } from "./resources/named-queries.js";
export { Notebook } from "./resources/notebook.js";
export { NotebookMetadataApi } from "./resources/notebook-metadata-api.js";
export { Operations } from "./resources/operations.js";
export { PreparedStatements } from "./resources/prepared-statements.js";
export { QueryExecutions } from "./resources/query-executions.js";
export { Session } from "./resources/session.js";
export { SystemTableConfiguration } from "./resources/system-table-configuration.js";
export { TableMetadataApi } from "./resources/table-metadata-api.js";
export { Tags } from "./resources/tags.js";
export { WorkGroups } from "./resources/work-groups.js";

export { aclConfigurationSchema, type AclConfiguration } from "./models/acl-configuration.js";
export { applicationDpuSizesSchema, type ApplicationDpuSizes } from "./models/application-dpu-sizes.js";
export { athenaErrorSchema, type AthenaError } from "./models/athena-error.js";
export {
  batchGetNamedQueryInputSchema,
  type BatchGetNamedQueryInput,
} from "./models/batch-get-named-query-input.js";
export {
  batchGetNamedQueryOutputSchema,
  type BatchGetNamedQueryOutput,
} from "./models/batch-get-named-query-output.js";
export {
  batchGetPreparedStatementInputSchema,
  type BatchGetPreparedStatementInput,
} from "./models/batch-get-prepared-statement-input.js";
export {
  batchGetPreparedStatementOutputSchema,
  type BatchGetPreparedStatementOutput,
} from "./models/batch-get-prepared-statement-output.js";
export {
  batchGetQueryExecutionInputSchema,
  type BatchGetQueryExecutionInput,
} from "./models/batch-get-query-execution-input.js";
export {
  batchGetQueryExecutionOutputSchema,
  type BatchGetQueryExecutionOutput,
} from "./models/batch-get-query-execution-output.js";
export {
  calculationConfigurationSchema,
  type CalculationConfiguration,
} from "./models/calculation-configuration.js";
export { calculationResultSchema, type CalculationResult } from "./models/calculation-result.js";
export { calculationStatisticsSchema, type CalculationStatistics } from "./models/calculation-statistics.js";
export { calculationStatusSchema, type CalculationStatus } from "./models/calculation-status.js";
export { calculationSummarySchema, type CalculationSummary } from "./models/calculation-summary.js";
export {
  cancelCapacityReservationInputSchema,
  type CancelCapacityReservationInput,
} from "./models/cancel-capacity-reservation-input.js";
export { capacityAllocationSchema, type CapacityAllocation } from "./models/capacity-allocation.js";
export { capacityAssignmentSchema, type CapacityAssignment } from "./models/capacity-assignment.js";
export {
  capacityAssignmentConfigurationSchema,
  type CapacityAssignmentConfiguration,
} from "./models/capacity-assignment-configuration.js";
export { capacityReservationSchema, type CapacityReservation } from "./models/capacity-reservation.js";
export { classificationSchema, type Classification } from "./models/classification.js";
export {
  cloudWatchLoggingConfigurationSchema,
  type CloudWatchLoggingConfiguration,
} from "./models/cloud-watch-logging-configuration.js";
export { columnSchema, type Column } from "./models/column.js";
export { columnInfoSchema, type ColumnInfo } from "./models/column-info.js";
export { ConnectionType, connectionTypeSchema } from "./models/connection-type.js";
export {
  createCapacityReservationInputSchema,
  type CreateCapacityReservationInput,
} from "./models/create-capacity-reservation-input.js";
export {
  createDataCatalogInputSchema,
  type CreateDataCatalogInput,
} from "./models/create-data-catalog-input.js";
export {
  createDataCatalogOutputSchema,
  type CreateDataCatalogOutput,
} from "./models/create-data-catalog-output.js";
export {
  createNamedQueryInputSchema,
  type CreateNamedQueryInput,
} from "./models/create-named-query-input.js";
export {
  createNamedQueryOutputSchema,
  type CreateNamedQueryOutput,
} from "./models/create-named-query-output.js";
export { createNotebookInputSchema, type CreateNotebookInput } from "./models/create-notebook-input.js";
export { createNotebookOutputSchema, type CreateNotebookOutput } from "./models/create-notebook-output.js";
export {
  createPreparedStatementInputSchema,
  type CreatePreparedStatementInput,
} from "./models/create-prepared-statement-input.js";
export {
  createPresignedNotebookUrlRequestSchema,
  type CreatePresignedNotebookUrlRequest,
} from "./models/create-presigned-notebook-url-request.js";
export {
  createPresignedNotebookUrlResponseSchema,
  type CreatePresignedNotebookUrlResponse,
} from "./models/create-presigned-notebook-url-response.js";
export {
  createSystemTableConfigurationInputSchema,
  type CreateSystemTableConfigurationInput,
} from "./models/create-system-table-configuration-input.js";
export {
  createSystemTableConfigurationOutputSchema,
  type CreateSystemTableConfigurationOutput,
} from "./models/create-system-table-configuration-output.js";
export { createWorkGroupInputSchema, type CreateWorkGroupInput } from "./models/create-work-group-input.js";
export {
  customerContentEncryptionConfigurationSchema,
  type CustomerContentEncryptionConfiguration,
} from "./models/customer-content-encryption-configuration.js";
export { dataCatalogSchema, type DataCatalog } from "./models/data-catalog.js";
export { dataCatalogSummarySchema, type DataCatalogSummary } from "./models/data-catalog-summary.js";
export { databaseSchema, type Database } from "./models/database.js";
export { datumSchema, type Datum } from "./models/datum.js";
export {
  deleteCapacityReservationInputSchema,
  type DeleteCapacityReservationInput,
} from "./models/delete-capacity-reservation-input.js";
export {
  deleteDataCatalogInputSchema,
  type DeleteDataCatalogInput,
} from "./models/delete-data-catalog-input.js";
export {
  deleteDataCatalogOutputSchema,
  type DeleteDataCatalogOutput,
} from "./models/delete-data-catalog-output.js";
export {
  deleteNamedQueryInputSchema,
  type DeleteNamedQueryInput,
} from "./models/delete-named-query-input.js";
export { deleteNotebookInputSchema, type DeleteNotebookInput } from "./models/delete-notebook-input.js";
export {
  deletePreparedStatementInputSchema,
  type DeletePreparedStatementInput,
} from "./models/delete-prepared-statement-input.js";
export {
  deleteSystemTableConfigurationInputSchema,
  type DeleteSystemTableConfigurationInput,
} from "./models/delete-system-table-configuration-input.js";
export { deleteWorkGroupInputSchema, type DeleteWorkGroupInput } from "./models/delete-work-group-input.js";
export {
  encryptionConfigurationSchema,
  type EncryptionConfiguration,
} from "./models/encryption-configuration.js";
export { EncryptionOption, encryptionOptionSchema } from "./models/encryption-option.js";
export { engineConfigurationSchema, type EngineConfiguration } from "./models/engine-configuration.js";
export { engineVersionSchema, type EngineVersion } from "./models/engine-version.js";
export { ExecutorState, executorStateSchema } from "./models/executor-state.js";
export { ExecutorStateFilter, executorStateFilterSchema } from "./models/executor-state-filter.js";
export { ExecutorType, executorTypeSchema } from "./models/executor-type.js";
export { executorsSummarySchema, type ExecutorsSummary } from "./models/executors-summary.js";
export { exportNotebookInputSchema, type ExportNotebookInput } from "./models/export-notebook-input.js";
export { exportNotebookOutputSchema, type ExportNotebookOutput } from "./models/export-notebook-output.js";
export { filterDefinitionSchema, type FilterDefinition } from "./models/filter-definition.js";
export {
  getCalculationExecutionCodeRequestSchema,
  type GetCalculationExecutionCodeRequest,
} from "./models/get-calculation-execution-code-request.js";
export {
  getCalculationExecutionCodeResponseSchema,
  type GetCalculationExecutionCodeResponse,
} from "./models/get-calculation-execution-code-response.js";
export {
  getCalculationExecutionRequestSchema,
  type GetCalculationExecutionRequest,
} from "./models/get-calculation-execution-request.js";
export {
  getCalculationExecutionResponseSchema,
  type GetCalculationExecutionResponse,
} from "./models/get-calculation-execution-response.js";
export {
  getCalculationExecutionStatusRequestSchema,
  type GetCalculationExecutionStatusRequest,
} from "./models/get-calculation-execution-status-request.js";
export {
  getCalculationExecutionStatusResponseSchema,
  type GetCalculationExecutionStatusResponse,
} from "./models/get-calculation-execution-status-response.js";
export {
  getCapacityAssignmentConfigurationInputSchema,
  type GetCapacityAssignmentConfigurationInput,
} from "./models/get-capacity-assignment-configuration-input.js";
export {
  getCapacityAssignmentConfigurationOutputSchema,
  type GetCapacityAssignmentConfigurationOutput,
} from "./models/get-capacity-assignment-configuration-output.js";
export {
  getCapacityReservationInputSchema,
  type GetCapacityReservationInput,
} from "./models/get-capacity-reservation-input.js";
export {
  getCapacityReservationOutputSchema,
  type GetCapacityReservationOutput,
} from "./models/get-capacity-reservation-output.js";
export { getDataCatalogInputSchema, type GetDataCatalogInput } from "./models/get-data-catalog-input.js";
export { getDataCatalogOutputSchema, type GetDataCatalogOutput } from "./models/get-data-catalog-output.js";
export { getDatabaseInputSchema, type GetDatabaseInput } from "./models/get-database-input.js";
export { getDatabaseOutputSchema, type GetDatabaseOutput } from "./models/get-database-output.js";
export { getNamedQueryInputSchema, type GetNamedQueryInput } from "./models/get-named-query-input.js";
export { getNamedQueryOutputSchema, type GetNamedQueryOutput } from "./models/get-named-query-output.js";
export {
  getNotebookMetadataInputSchema,
  type GetNotebookMetadataInput,
} from "./models/get-notebook-metadata-input.js";
export {
  getNotebookMetadataOutputSchema,
  type GetNotebookMetadataOutput,
} from "./models/get-notebook-metadata-output.js";
export {
  getPreparedStatementInputSchema,
  type GetPreparedStatementInput,
} from "./models/get-prepared-statement-input.js";
export {
  getPreparedStatementOutputSchema,
  type GetPreparedStatementOutput,
} from "./models/get-prepared-statement-output.js";
export {
  getQueryExecutionInputSchema,
  type GetQueryExecutionInput,
} from "./models/get-query-execution-input.js";
export {
  getQueryExecutionOutputSchema,
  type GetQueryExecutionOutput,
} from "./models/get-query-execution-output.js";
export { getQueryResultsInputSchema, type GetQueryResultsInput } from "./models/get-query-results-input.js";
export {
  getQueryResultsOutputSchema,
  type GetQueryResultsOutput,
} from "./models/get-query-results-output.js";
export {
  getQueryRuntimeStatisticsInputSchema,
  type GetQueryRuntimeStatisticsInput,
} from "./models/get-query-runtime-statistics-input.js";
export {
  getQueryRuntimeStatisticsOutputSchema,
  type GetQueryRuntimeStatisticsOutput,
} from "./models/get-query-runtime-statistics-output.js";
export {
  getResourceDashboardRequestSchema,
  type GetResourceDashboardRequest,
} from "./models/get-resource-dashboard-request.js";
export {
  getResourceDashboardResponseSchema,
  type GetResourceDashboardResponse,
} from "./models/get-resource-dashboard-response.js";
export {
  getSessionEndpointRequestSchema,
  type GetSessionEndpointRequest,
} from "./models/get-session-endpoint-request.js";
export {
  getSessionEndpointResponseSchema,
  type GetSessionEndpointResponse,
} from "./models/get-session-endpoint-response.js";
export { getSessionRequestSchema, type GetSessionRequest } from "./models/get-session-request.js";
export { getSessionResponseSchema, type GetSessionResponse } from "./models/get-session-response.js";
export {
  getSessionStatusRequestSchema,
  type GetSessionStatusRequest,
} from "./models/get-session-status-request.js";
export {
  getSessionStatusResponseSchema,
  type GetSessionStatusResponse,
} from "./models/get-session-status-response.js";
export {
  getSystemTableConfigurationInputSchema,
  type GetSystemTableConfigurationInput,
} from "./models/get-system-table-configuration-input.js";
export {
  getSystemTableConfigurationOutputSchema,
  type GetSystemTableConfigurationOutput,
} from "./models/get-system-table-configuration-output.js";
export {
  getTableMetadataInputSchema,
  type GetTableMetadataInput,
} from "./models/get-table-metadata-input.js";
export {
  getTableMetadataOutputSchema,
  type GetTableMetadataOutput,
} from "./models/get-table-metadata-output.js";
export { getWorkGroupInputSchema, type GetWorkGroupInput } from "./models/get-work-group-input.js";
export { getWorkGroupOutputSchema, type GetWorkGroupOutput } from "./models/get-work-group-output.js";
export {
  identityCenterConfigurationSchema,
  type IdentityCenterConfiguration,
} from "./models/identity-center-configuration.js";
export { importNotebookInputSchema, type ImportNotebookInput } from "./models/import-notebook-input.js";
export { importNotebookOutputSchema, type ImportNotebookOutput } from "./models/import-notebook-output.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "./models/invalid-request-exception.js";
export {
  invalidRequestExceptionErrorSchema,
  type InvalidRequestExceptionError,
} from "./models/invalid-request-exception-error.js";
export {
  listApplicationDpuSizesInputSchema,
  type ListApplicationDpuSizesInput,
} from "./models/list-application-dpu-sizes-input.js";
export {
  listApplicationDpuSizesOutputSchema,
  type ListApplicationDpuSizesOutput,
} from "./models/list-application-dpu-sizes-output.js";
export {
  listCalculationExecutionsRequestSchema,
  type ListCalculationExecutionsRequest,
} from "./models/list-calculation-executions-request.js";
export {
  listCalculationExecutionsResponseSchema,
  type ListCalculationExecutionsResponse,
} from "./models/list-calculation-executions-response.js";
export {
  listCapacityReservationsInputSchema,
  type ListCapacityReservationsInput,
} from "./models/list-capacity-reservations-input.js";
export {
  listCapacityReservationsOutputSchema,
  type ListCapacityReservationsOutput,
} from "./models/list-capacity-reservations-output.js";
export {
  listDataCatalogsInputSchema,
  type ListDataCatalogsInput,
} from "./models/list-data-catalogs-input.js";
export {
  listDataCatalogsOutputSchema,
  type ListDataCatalogsOutput,
} from "./models/list-data-catalogs-output.js";
export { listDatabasesInputSchema, type ListDatabasesInput } from "./models/list-databases-input.js";
export { listDatabasesOutputSchema, type ListDatabasesOutput } from "./models/list-databases-output.js";
export {
  listEngineVersionsInputSchema,
  type ListEngineVersionsInput,
} from "./models/list-engine-versions-input.js";
export {
  listEngineVersionsOutputSchema,
  type ListEngineVersionsOutput,
} from "./models/list-engine-versions-output.js";
export { listExecutorsRequestSchema, type ListExecutorsRequest } from "./models/list-executors-request.js";
export { listExecutorsResponseSchema, type ListExecutorsResponse } from "./models/list-executors-response.js";
export {
  listNamedQueriesInputSchema,
  type ListNamedQueriesInput,
} from "./models/list-named-queries-input.js";
export {
  listNamedQueriesOutputSchema,
  type ListNamedQueriesOutput,
} from "./models/list-named-queries-output.js";
export {
  listNotebookMetadataInputSchema,
  type ListNotebookMetadataInput,
} from "./models/list-notebook-metadata-input.js";
export {
  listNotebookMetadataOutputSchema,
  type ListNotebookMetadataOutput,
} from "./models/list-notebook-metadata-output.js";
export {
  listNotebookSessionsRequestSchema,
  type ListNotebookSessionsRequest,
} from "./models/list-notebook-sessions-request.js";
export {
  listNotebookSessionsResponseSchema,
  type ListNotebookSessionsResponse,
} from "./models/list-notebook-sessions-response.js";
export {
  listPreparedStatementsInputSchema,
  type ListPreparedStatementsInput,
} from "./models/list-prepared-statements-input.js";
export {
  listPreparedStatementsOutputSchema,
  type ListPreparedStatementsOutput,
} from "./models/list-prepared-statements-output.js";
export {
  listQueryExecutionsInputSchema,
  type ListQueryExecutionsInput,
} from "./models/list-query-executions-input.js";
export {
  listQueryExecutionsOutputSchema,
  type ListQueryExecutionsOutput,
} from "./models/list-query-executions-output.js";
export { listSessionsRequestSchema, type ListSessionsRequest } from "./models/list-sessions-request.js";
export { listSessionsResponseSchema, type ListSessionsResponse } from "./models/list-sessions-response.js";
export {
  listSystemTableStatusesInputSchema,
  type ListSystemTableStatusesInput,
} from "./models/list-system-table-statuses-input.js";
export {
  listSystemTableStatusesOutputSchema,
  type ListSystemTableStatusesOutput,
} from "./models/list-system-table-statuses-output.js";
export {
  listTableMetadataInputSchema,
  type ListTableMetadataInput,
} from "./models/list-table-metadata-input.js";
export {
  listTableMetadataOutputSchema,
  type ListTableMetadataOutput,
} from "./models/list-table-metadata-output.js";
export {
  listTagsForResourceInputSchema,
  type ListTagsForResourceInput,
} from "./models/list-tags-for-resource-input.js";
export {
  listTagsForResourceOutputSchema,
  type ListTagsForResourceOutput,
} from "./models/list-tags-for-resource-output.js";
export { listWorkGroupsInputSchema, type ListWorkGroupsInput } from "./models/list-work-groups-input.js";
export { listWorkGroupsOutputSchema, type ListWorkGroupsOutput } from "./models/list-work-groups-output.js";
export {
  managedLoggingConfigurationSchema,
  type ManagedLoggingConfiguration,
} from "./models/managed-logging-configuration.js";
export {
  managedQueryResultsConfigurationSchema,
  type ManagedQueryResultsConfiguration,
} from "./models/managed-query-results-configuration.js";
export {
  managedQueryResultsConfigurationUpdatesSchema,
  type ManagedQueryResultsConfigurationUpdates,
} from "./models/managed-query-results-configuration-updates.js";
export {
  managedQueryResultsEncryptionConfigurationSchema,
  type ManagedQueryResultsEncryptionConfiguration,
} from "./models/managed-query-results-encryption-configuration.js";
export {
  monitoringConfigurationSchema,
  type MonitoringConfiguration,
} from "./models/monitoring-configuration.js";
export { namedQuerySchema, type NamedQuery } from "./models/named-query.js";
export { notebookMetadataSchema, type NotebookMetadata } from "./models/notebook-metadata.js";
export {
  notebookSessionSummarySchema,
  type NotebookSessionSummary,
} from "./models/notebook-session-summary.js";
export { Nullable, nullableSchema } from "./models/nullable.js";
export { preparedStatementSchema, type PreparedStatement } from "./models/prepared-statement.js";
export {
  preparedStatementSummarySchema,
  type PreparedStatementSummary,
} from "./models/prepared-statement-summary.js";
export {
  putCapacityAssignmentConfigurationInputSchema,
  type PutCapacityAssignmentConfigurationInput,
} from "./models/put-capacity-assignment-configuration-input.js";
export { queryExecutionSchema, type QueryExecution } from "./models/query-execution.js";
export { queryExecutionContextSchema, type QueryExecutionContext } from "./models/query-execution-context.js";
export {
  queryExecutionStatisticsSchema,
  type QueryExecutionStatistics,
} from "./models/query-execution-statistics.js";
export { queryExecutionStatusSchema, type QueryExecutionStatus } from "./models/query-execution-status.js";
export { QueryResultType, queryResultTypeSchema } from "./models/query-result-type.js";
export {
  queryResultsS3AccessGrantsConfigurationSchema,
  type QueryResultsS3AccessGrantsConfiguration,
} from "./models/query-results-s3-access-grants-configuration.js";
export {
  queryRuntimeStatisticsSchema,
  type QueryRuntimeStatistics,
} from "./models/query-runtime-statistics.js";
export {
  queryRuntimeStatisticsRowsSchema,
  type QueryRuntimeStatisticsRows,
} from "./models/query-runtime-statistics-rows.js";
export {
  queryRuntimeStatisticsTimelineSchema,
  type QueryRuntimeStatisticsTimeline,
} from "./models/query-runtime-statistics-timeline.js";
export { queryStageSchema, type QueryStage } from "./models/query-stage.js";
export { queryStagePlanNodeSchema, type QueryStagePlanNode } from "./models/query-stage-plan-node.js";
export { resultConfigurationSchema, type ResultConfiguration } from "./models/result-configuration.js";
export {
  resultConfigurationUpdatesSchema,
  type ResultConfigurationUpdates,
} from "./models/result-configuration-updates.js";
export {
  resultReuseByAgeConfigurationSchema,
  type ResultReuseByAgeConfiguration,
} from "./models/result-reuse-by-age-configuration.js";
export {
  resultReuseConfigurationSchema,
  type ResultReuseConfiguration,
} from "./models/result-reuse-configuration.js";
export {
  resultReuseInformationSchema,
  type ResultReuseInformation,
} from "./models/result-reuse-information.js";
export { resultSetSchema, type ResultSet } from "./models/result-set.js";
export { resultSetMetadataSchema, type ResultSetMetadata } from "./models/result-set-metadata.js";
export { rowSchema, type Row } from "./models/row.js";
export {
  s3LoggingConfigurationSchema,
  type S3LoggingConfiguration,
} from "./models/s3-logging-configuration.js";
export { sessionConfigurationSchema, type SessionConfiguration } from "./models/session-configuration.js";
export { sessionStatisticsSchema, type SessionStatistics } from "./models/session-statistics.js";
export { sessionStatusSchema, type SessionStatus } from "./models/session-status.js";
export { sessionSummarySchema, type SessionSummary } from "./models/session-summary.js";
export {
  startCalculationExecutionRequestSchema,
  type StartCalculationExecutionRequest,
} from "./models/start-calculation-execution-request.js";
export {
  startCalculationExecutionResponseSchema,
  type StartCalculationExecutionResponse,
} from "./models/start-calculation-execution-response.js";
export {
  startQueryExecutionInputSchema,
  type StartQueryExecutionInput,
} from "./models/start-query-execution-input.js";
export {
  startQueryExecutionOutputSchema,
  type StartQueryExecutionOutput,
} from "./models/start-query-execution-output.js";
export { startSessionRequestSchema, type StartSessionRequest } from "./models/start-session-request.js";
export { startSessionResponseSchema, type StartSessionResponse } from "./models/start-session-response.js";
export { State, stateSchema } from "./models/state.js";
export { StateFilter, stateFilterSchema } from "./models/state-filter.js";
export {
  StateFilterAmazonAthenaSessionApi,
  stateFilterAmazonAthenaSessionApiSchema,
} from "./models/state-filter-amazon-athena-session-api.js";
export {
  StateAmazonAthenaQueryExecutionsApi,
  stateAmazonAthenaQueryExecutionsApiSchema,
} from "./models/state-amazon-athena-query-executions-api.js";
export {
  StateAmazonAthenaWorkGroupsApi,
  stateAmazonAthenaWorkGroupsApiSchema,
} from "./models/state-amazon-athena-work-groups-api.js";
export { StateIdle, stateIdleSchema } from "./models/state-idle.js";
export {
  StateUpdateWorkGroupInput,
  stateUpdateWorkGroupInputSchema,
} from "./models/state-update-work-group-input.js";
export { StateVariantHvjxbm, stateVariantHvjxbmSchema } from "./models/state-variant-hvjxbm.js";
export { StateWorkGroupSummary, stateWorkGroupSummarySchema } from "./models/state-work-group-summary.js";
export { StatementType, statementTypeSchema } from "./models/statement-type.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAmazonAthenaDataCatalogsApi,
  statusAmazonAthenaDataCatalogsApiSchema,
} from "./models/status-amazon-athena-data-catalogs-api.js";
export {
  StatusCapacityReservation,
  statusCapacityReservationSchema,
} from "./models/status-capacity-reservation.js";
export {
  stopCalculationExecutionRequestSchema,
  type StopCalculationExecutionRequest,
} from "./models/stop-calculation-execution-request.js";
export {
  stopCalculationExecutionResponseSchema,
  type StopCalculationExecutionResponse,
} from "./models/stop-calculation-execution-response.js";
export {
  stopQueryExecutionInputSchema,
  type StopQueryExecutionInput,
} from "./models/stop-query-execution-input.js";
export { systemTableStatusSchema, type SystemTableStatus } from "./models/system-table-status.js";
export { tableMetadataSchema, type TableMetadata } from "./models/table-metadata.js";
export { TableName, tableNameSchema } from "./models/table-name.js";
export { TableNameVariantSocfvb, tableNameVariantSocfvbSchema } from "./models/table-name-variant-socfvb.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceInputSchema, type TagResourceInput } from "./models/tag-resource-input.js";
export {
  terminateSessionRequestSchema,
  type TerminateSessionRequest,
} from "./models/terminate-session-request.js";
export {
  terminateSessionResponseSchema,
  type TerminateSessionResponse,
} from "./models/terminate-session-response.js";
export { Type, typeSchema } from "./models/type.js";
export {
  TypeAmazonAthenaNotebookApi,
  typeAmazonAthenaNotebookApiSchema,
} from "./models/type-amazon-athena-notebook-api.js";
export { TypeDataCatalog, typeDataCatalogSchema } from "./models/type-data-catalog.js";
export { TypeDataCatalogSummary, typeDataCatalogSummarySchema } from "./models/type-data-catalog-summary.js";
export {
  TypeUpdateDataCatalogInput,
  typeUpdateDataCatalogInputSchema,
} from "./models/type-update-data-catalog-input.js";
export {
  unprocessedNamedQueryIdSchema,
  type UnprocessedNamedQueryId,
} from "./models/unprocessed-named-query-id.js";
export {
  unprocessedPreparedStatementNameSchema,
  type UnprocessedPreparedStatementName,
} from "./models/unprocessed-prepared-statement-name.js";
export {
  unprocessedQueryExecutionIdSchema,
  type UnprocessedQueryExecutionId,
} from "./models/unprocessed-query-execution-id.js";
export { untagResourceInputSchema, type UntagResourceInput } from "./models/untag-resource-input.js";
export {
  updateCapacityReservationInputSchema,
  type UpdateCapacityReservationInput,
} from "./models/update-capacity-reservation-input.js";
export {
  updateDataCatalogInputSchema,
  type UpdateDataCatalogInput,
} from "./models/update-data-catalog-input.js";
export {
  updateNamedQueryInputSchema,
  type UpdateNamedQueryInput,
} from "./models/update-named-query-input.js";
export { updateNotebookInputSchema, type UpdateNotebookInput } from "./models/update-notebook-input.js";
export {
  updateNotebookMetadataInputSchema,
  type UpdateNotebookMetadataInput,
} from "./models/update-notebook-metadata-input.js";
export {
  updatePreparedStatementInputSchema,
  type UpdatePreparedStatementInput,
} from "./models/update-prepared-statement-input.js";
export {
  updateSystemTableConfigurationInputSchema,
  type UpdateSystemTableConfigurationInput,
} from "./models/update-system-table-configuration-input.js";
export {
  updateSystemTableConfigurationOutputSchema,
  type UpdateSystemTableConfigurationOutput,
} from "./models/update-system-table-configuration-output.js";
export { updateWorkGroupInputSchema, type UpdateWorkGroupInput } from "./models/update-work-group-input.js";
export { workGroupSchema, type WorkGroup } from "./models/work-group.js";
export {
  workGroupConfigurationSchema,
  type WorkGroupConfiguration,
} from "./models/work-group-configuration.js";
export {
  workGroupConfigurationUpdatesSchema,
  type WorkGroupConfigurationUpdates,
} from "./models/work-group-configuration-updates.js";
export { workGroupSummarySchema, type WorkGroupSummary } from "./models/work-group-summary.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonAthenaCapacityReservationApi,
  xAmzTargetAmazonAthenaCapacityReservationApiSchema,
} from "./models/xamz-target-amazon-athena-capacity-reservation-api.js";
export {
  XAmzTargetAmazonAthenaDataCatalogsApi,
  xAmzTargetAmazonAthenaDataCatalogsApiSchema,
} from "./models/xamz-target-amazon-athena-data-catalogs-api.js";
export {
  XAmzTargetAmazonAthenaDatabasesApi,
  xAmzTargetAmazonAthenaDatabasesApiSchema,
} from "./models/xamz-target-amazon-athena-databases-api.js";
export {
  XAmzTargetAmazonAthenaNamedQueriesApi,
  xAmzTargetAmazonAthenaNamedQueriesApiSchema,
} from "./models/xamz-target-amazon-athena-named-queries-api.js";
export {
  XAmzTargetAmazonAthenaNotebookApi,
  xAmzTargetAmazonAthenaNotebookApiSchema,
} from "./models/xamz-target-amazon-athena-notebook-api.js";
export {
  XAmzTargetAmazonAthenaNotebookMetadataApi,
  xAmzTargetAmazonAthenaNotebookMetadataApiSchema,
} from "./models/xamz-target-amazon-athena-notebook-metadata-api.js";
export {
  XAmzTargetAmazonAthenaOperationsApi,
  xAmzTargetAmazonAthenaOperationsApiSchema,
} from "./models/xamz-target-amazon-athena-operations-api.js";
export {
  XAmzTargetAmazonAthenaPreparedStatementsApi,
  xAmzTargetAmazonAthenaPreparedStatementsApiSchema,
} from "./models/xamz-target-amazon-athena-prepared-statements-api.js";
export {
  XAmzTargetAmazonAthenaQueryExecutionsApi,
  xAmzTargetAmazonAthenaQueryExecutionsApiSchema,
} from "./models/xamz-target-amazon-athena-query-executions-api.js";
export {
  XAmzTargetAmazonAthenaSessionApi,
  xAmzTargetAmazonAthenaSessionApiSchema,
} from "./models/xamz-target-amazon-athena-session-api.js";
export {
  XAmzTargetAmazonAthenaSystemTableConfigurationApi,
  xAmzTargetAmazonAthenaSystemTableConfigurationApiSchema,
} from "./models/xamz-target-amazon-athena-system-table-configuration-api.js";
export {
  XAmzTargetAmazonAthenaTableMetadataApi,
  xAmzTargetAmazonAthenaTableMetadataApiSchema,
} from "./models/xamz-target-amazon-athena-table-metadata-api.js";
export {
  XAmzTargetAmazonAthenaTagsApi,
  xAmzTargetAmazonAthenaTagsApiSchema,
} from "./models/xamz-target-amazon-athena-tags-api.js";
export {
  XAmzTargetAmazonAthenaWorkGroupsApi,
  xAmzTargetAmazonAthenaWorkGroupsApiSchema,
} from "./models/xamz-target-amazon-athena-work-groups-api.js";
export {
  XAmzTargetCreateCapacityReservation,
  xAmzTargetCreateCapacityReservationSchema,
} from "./models/xamz-target-create-capacity-reservation.js";
export {
  XAmzTargetCreateNamedQuery,
  xAmzTargetCreateNamedQuerySchema,
} from "./models/xamz-target-create-named-query.js";
export {
  XAmzTargetCreatePreparedStatement,
  xAmzTargetCreatePreparedStatementSchema,
} from "./models/xamz-target-create-prepared-statement.js";
export {
  XAmzTargetCreatePresignedNotebookUrl,
  xAmzTargetCreatePresignedNotebookUrlSchema,
} from "./models/xamz-target-create-presigned-notebook-url.js";
export {
  XAmzTargetDeleteCapacityReservation,
  xAmzTargetDeleteCapacityReservationSchema,
} from "./models/xamz-target-delete-capacity-reservation.js";
export {
  XAmzTargetDeleteDataCatalog,
  xAmzTargetDeleteDataCatalogSchema,
} from "./models/xamz-target-delete-data-catalog.js";
export {
  XAmzTargetDeleteNamedQuery,
  xAmzTargetDeleteNamedQuerySchema,
} from "./models/xamz-target-delete-named-query.js";
export {
  XAmzTargetDeleteNotebook,
  xAmzTargetDeleteNotebookSchema,
} from "./models/xamz-target-delete-notebook.js";
export {
  XAmzTargetDeletePreparedStatement,
  xAmzTargetDeletePreparedStatementSchema,
} from "./models/xamz-target-delete-prepared-statement.js";
export {
  XAmzTargetDeleteSystemTableConfiguration,
  xAmzTargetDeleteSystemTableConfigurationSchema,
} from "./models/xamz-target-delete-system-table-configuration.js";
export {
  XAmzTargetDeleteWorkGroup,
  xAmzTargetDeleteWorkGroupSchema,
} from "./models/xamz-target-delete-work-group.js";
export {
  XAmzTargetExportNotebook,
  xAmzTargetExportNotebookSchema,
} from "./models/xamz-target-export-notebook.js";
export {
  XAmzTargetGetCalculationExecutionCode,
  xAmzTargetGetCalculationExecutionCodeSchema,
} from "./models/xamz-target-get-calculation-execution-code.js";
export {
  XAmzTargetGetCalculationExecutionStatus,
  xAmzTargetGetCalculationExecutionStatusSchema,
} from "./models/xamz-target-get-calculation-execution-status.js";
export {
  XAmzTargetGetCapacityAssignmentConfiguration,
  xAmzTargetGetCapacityAssignmentConfigurationSchema,
} from "./models/xamz-target-get-capacity-assignment-configuration.js";
export {
  XAmzTargetGetCapacityReservation,
  xAmzTargetGetCapacityReservationSchema,
} from "./models/xamz-target-get-capacity-reservation.js";
export {
  XAmzTargetGetDataCatalog,
  xAmzTargetGetDataCatalogSchema,
} from "./models/xamz-target-get-data-catalog.js";
export {
  XAmzTargetGetNamedQuery,
  xAmzTargetGetNamedQuerySchema,
} from "./models/xamz-target-get-named-query.js";
export {
  XAmzTargetGetPreparedStatement,
  xAmzTargetGetPreparedStatementSchema,
} from "./models/xamz-target-get-prepared-statement.js";
export {
  XAmzTargetGetQueryExecution,
  xAmzTargetGetQueryExecutionSchema,
} from "./models/xamz-target-get-query-execution.js";
export {
  XAmzTargetGetQueryResults,
  xAmzTargetGetQueryResultsSchema,
} from "./models/xamz-target-get-query-results.js";
export {
  XAmzTargetGetQueryRuntimeStatistics,
  xAmzTargetGetQueryRuntimeStatisticsSchema,
} from "./models/xamz-target-get-query-runtime-statistics.js";
export {
  XAmzTargetGetResourceDashboard,
  xAmzTargetGetResourceDashboardSchema,
} from "./models/xamz-target-get-resource-dashboard.js";
export {
  XAmzTargetGetSessionEndpoint,
  xAmzTargetGetSessionEndpointSchema,
} from "./models/xamz-target-get-session-endpoint.js";
export {
  XAmzTargetGetSessionStatus,
  xAmzTargetGetSessionStatusSchema,
} from "./models/xamz-target-get-session-status.js";
export {
  XAmzTargetGetSystemTableConfiguration,
  xAmzTargetGetSystemTableConfigurationSchema,
} from "./models/xamz-target-get-system-table-configuration.js";
export { XAmzTargetGetWorkGroup, xAmzTargetGetWorkGroupSchema } from "./models/xamz-target-get-work-group.js";
export {
  XAmzTargetImportNotebook,
  xAmzTargetImportNotebookSchema,
} from "./models/xamz-target-import-notebook.js";
export {
  XAmzTargetListApplicationDpuSizes,
  xAmzTargetListApplicationDpuSizesSchema,
} from "./models/xamz-target-list-application-dpu-sizes.js";
export {
  XAmzTargetListCalculationExecutions,
  xAmzTargetListCalculationExecutionsSchema,
} from "./models/xamz-target-list-calculation-executions.js";
export {
  XAmzTargetListCapacityReservations,
  xAmzTargetListCapacityReservationsSchema,
} from "./models/xamz-target-list-capacity-reservations.js";
export {
  XAmzTargetListDataCatalogs,
  xAmzTargetListDataCatalogsSchema,
} from "./models/xamz-target-list-data-catalogs.js";
export {
  XAmzTargetListDatabases,
  xAmzTargetListDatabasesSchema,
} from "./models/xamz-target-list-databases.js";
export {
  XAmzTargetListEngineVersions,
  xAmzTargetListEngineVersionsSchema,
} from "./models/xamz-target-list-engine-versions.js";
export {
  XAmzTargetListExecutors,
  xAmzTargetListExecutorsSchema,
} from "./models/xamz-target-list-executors.js";
export {
  XAmzTargetListNamedQueries,
  xAmzTargetListNamedQueriesSchema,
} from "./models/xamz-target-list-named-queries.js";
export {
  XAmzTargetListNotebookMetadata,
  xAmzTargetListNotebookMetadataSchema,
} from "./models/xamz-target-list-notebook-metadata.js";
export {
  XAmzTargetListNotebookSessions,
  xAmzTargetListNotebookSessionsSchema,
} from "./models/xamz-target-list-notebook-sessions.js";
export {
  XAmzTargetListPreparedStatements,
  xAmzTargetListPreparedStatementsSchema,
} from "./models/xamz-target-list-prepared-statements.js";
export {
  XAmzTargetListQueryExecutions,
  xAmzTargetListQueryExecutionsSchema,
} from "./models/xamz-target-list-query-executions.js";
export { XAmzTargetListSessions, xAmzTargetListSessionsSchema } from "./models/xamz-target-list-sessions.js";
export {
  XAmzTargetListSystemTableStatuses,
  xAmzTargetListSystemTableStatusesSchema,
} from "./models/xamz-target-list-system-table-statuses.js";
export {
  XAmzTargetListTableMetadata,
  xAmzTargetListTableMetadataSchema,
} from "./models/xamz-target-list-table-metadata.js";
export {
  XAmzTargetListWorkGroups,
  xAmzTargetListWorkGroupsSchema,
} from "./models/xamz-target-list-work-groups.js";
export {
  XAmzTargetPutCapacityAssignmentConfiguration,
  xAmzTargetPutCapacityAssignmentConfigurationSchema,
} from "./models/xamz-target-put-capacity-assignment-configuration.js";
export {
  XAmzTargetStartCalculationExecution,
  xAmzTargetStartCalculationExecutionSchema,
} from "./models/xamz-target-start-calculation-execution.js";
export {
  XAmzTargetStartQueryExecution,
  xAmzTargetStartQueryExecutionSchema,
} from "./models/xamz-target-start-query-execution.js";
export { XAmzTargetStartSession, xAmzTargetStartSessionSchema } from "./models/xamz-target-start-session.js";
export {
  XAmzTargetStopCalculationExecution,
  xAmzTargetStopCalculationExecutionSchema,
} from "./models/xamz-target-stop-calculation-execution.js";
export {
  XAmzTargetStopQueryExecution,
  xAmzTargetStopQueryExecutionSchema,
} from "./models/xamz-target-stop-query-execution.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateCapacityReservation,
  xAmzTargetUpdateCapacityReservationSchema,
} from "./models/xamz-target-update-capacity-reservation.js";
export {
  XAmzTargetUpdateDataCatalog,
  xAmzTargetUpdateDataCatalogSchema,
} from "./models/xamz-target-update-data-catalog.js";
export {
  XAmzTargetUpdateNamedQuery,
  xAmzTargetUpdateNamedQuerySchema,
} from "./models/xamz-target-update-named-query.js";
export {
  XAmzTargetUpdateNotebook,
  xAmzTargetUpdateNotebookSchema,
} from "./models/xamz-target-update-notebook.js";
export {
  XAmzTargetUpdateNotebookMetadata,
  xAmzTargetUpdateNotebookMetadataSchema,
} from "./models/xamz-target-update-notebook-metadata.js";
export {
  XAmzTargetUpdatePreparedStatement,
  xAmzTargetUpdatePreparedStatementSchema,
} from "./models/xamz-target-update-prepared-statement.js";
export {
  XAmzTargetUpdateSystemTableConfiguration,
  xAmzTargetUpdateSystemTableConfigurationSchema,
} from "./models/xamz-target-update-system-table-configuration.js";
export {
  XAmzTargetUpdateWorkGroup,
  xAmzTargetUpdateWorkGroupSchema,
} from "./models/xamz-target-update-work-group.js";

export {
  CoreError as AmazonAthenaError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
