import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { CalculationExecution } from "./resources/calculation-execution.js";
import { CapacityReservationApi } from "./resources/capacity-reservation-api.js";
import { DataCatalogs } from "./resources/data-catalogs.js";
import { Databases } from "./resources/databases.js";
import { NamedQueries } from "./resources/named-queries.js";
import { NotebookMetadataApi } from "./resources/notebook-metadata-api.js";
import { Notebook } from "./resources/notebook.js";
import { Operations } from "./resources/operations.js";
import { PreparedStatements } from "./resources/prepared-statements.js";
import { QueryExecutions } from "./resources/query-executions.js";
import { Session } from "./resources/session.js";
import { SystemTableConfiguration } from "./resources/system-table-configuration.js";
import { TableMetadataApi } from "./resources/table-metadata-api.js";
import { Tags } from "./resources/tags.js";
import { WorkGroups } from "./resources/work-groups.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Athena. 4 operation(s).
 */
export class AmazonAthenaClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #calculationExecution?: CalculationExecution;
  #capacityReservationApi?: CapacityReservationApi;
  #dataCatalogs?: DataCatalogs;
  #databases?: Databases;
  #namedQueries?: NamedQueries;
  #notebook?: Notebook;
  #notebookMetadataApi?: NotebookMetadataApi;
  #operations?: Operations;
  #preparedStatements?: PreparedStatements;
  #queryExecutions?: QueryExecutions;
  #session?: Session;
  #systemTableConfiguration?: SystemTableConfiguration;
  #tableMetadataApi?: TableMetadataApi;
  #tags?: Tags;
  #workGroups?: WorkGroups;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_ATHENA_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonAthenaClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get calculationExecution(): CalculationExecution {
    return (this.#calculationExecution ??= new CalculationExecution(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get capacityReservationApi(): CapacityReservationApi {
    return (this.#capacityReservationApi ??= new CapacityReservationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataCatalogs(): DataCatalogs {
    return (this.#dataCatalogs ??= new DataCatalogs(this.#rawClient, this.#servers, this.#auth));
  }

  get databases(): Databases {
    return (this.#databases ??= new Databases(this.#rawClient, this.#servers, this.#auth));
  }

  get namedQueries(): NamedQueries {
    return (this.#namedQueries ??= new NamedQueries(this.#rawClient, this.#servers, this.#auth));
  }

  get notebook(): Notebook {
    return (this.#notebook ??= new Notebook(this.#rawClient, this.#servers, this.#auth));
  }

  get notebookMetadataApi(): NotebookMetadataApi {
    return (this.#notebookMetadataApi ??= new NotebookMetadataApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get preparedStatements(): PreparedStatements {
    return (this.#preparedStatements ??= new PreparedStatements(this.#rawClient, this.#servers, this.#auth));
  }

  get queryExecutions(): QueryExecutions {
    return (this.#queryExecutions ??= new QueryExecutions(this.#rawClient, this.#servers, this.#auth));
  }

  get session(): Session {
    return (this.#session ??= new Session(this.#rawClient, this.#servers, this.#auth));
  }

  get systemTableConfiguration(): SystemTableConfiguration {
    return (this.#systemTableConfiguration ??= new SystemTableConfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get tableMetadataApi(): TableMetadataApi {
    return (this.#tableMetadataApi ??= new TableMetadataApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get workGroups(): WorkGroups {
    return (this.#workGroups ??= new WorkGroups(this.#rawClient, this.#servers, this.#auth));
  }
}
