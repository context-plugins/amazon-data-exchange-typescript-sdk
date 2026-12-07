import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Assets } from "./resources/assets.js";
import { DataGrants } from "./resources/data-grants.js";
import { Datasets } from "./resources/datasets.js";
import { EventActions } from "./resources/event-actions.js";
import { Jobs } from "./resources/jobs.js";
import { Operations } from "./resources/operations.js";
import { Revisions } from "./resources/revisions.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Data Exchange. 4 operation(s).
 */
export class AmazonDataExchangeClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #assets?: Assets;
  #dataGrants?: DataGrants;
  #datasets?: Datasets;
  #eventActions?: EventActions;
  #jobs?: Jobs;
  #operations?: Operations;
  #revisions?: Revisions;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DATA_EXCHANGE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDataExchangeClient/0.1.0 TypeScript", schema: s.string() },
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

  get assets(): Assets {
    return (this.#assets ??= new Assets(this.#rawClient, this.#servers, this.#auth));
  }

  get dataGrants(): DataGrants {
    return (this.#dataGrants ??= new DataGrants(this.#rawClient, this.#servers, this.#auth));
  }

  get datasets(): Datasets {
    return (this.#datasets ??= new Datasets(this.#rawClient, this.#servers, this.#auth));
  }

  get eventActions(): EventActions {
    return (this.#eventActions ??= new EventActions(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get revisions(): Revisions {
    return (this.#revisions ??= new Revisions(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
