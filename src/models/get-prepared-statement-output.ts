import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preparedStatementSchema, type PreparedStatement } from "./prepared-statement.js";

export type GetPreparedStatementOutput = {
  preparedStatement?: PreparedStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPreparedStatementOutputSchema: Schema<GetPreparedStatementOutput> =
  s.object<GetPreparedStatementOutput>(
    {
      preparedStatement: s.optional(s.lazy(() => preparedStatementSchema)),
      _keysMap: {
        preparedStatement: "PreparedStatement",
      },
    },
    { additionalProperties: s.json() },
  );
