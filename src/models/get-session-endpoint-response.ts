import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSessionEndpointResponse = {
  /** The endpoint for connecting to the session. */
  endpointUrl: string;
  /** Authentication token for the connection */
  authToken: string;
  /** Expiration time of the auth token. */
  authTokenExpirationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionEndpointResponseSchema: Schema<GetSessionEndpointResponse> =
  s.object<GetSessionEndpointResponse>(
    {
      endpointUrl: s.string(),
      authToken: s.string(),
      authTokenExpirationTime: s.dateTime(),
      _keysMap: {
        endpointUrl: "EndpointUrl",
        authToken: "AuthToken",
        authTokenExpirationTime: "AuthTokenExpirationTime",
      },
    },
    { additionalProperties: s.json() },
  );
