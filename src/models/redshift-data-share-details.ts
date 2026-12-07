import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftDataShareDetails = {
  /** The ARN of the underlying Redshift data share that is being affected by this notification. */
  arn: string;
  /** The database name in the Redshift data share that is being affected by this notification. */
  database: string;
  /** A function name in the Redshift database that is being affected by this notification. */
  function?: string;
  /** A table name in the Redshift database that is being affected by this notification. */
  table?: string;
  /** A schema name in the Redshift database that is being affected by this notification. */
  schema?: string;
  /** A view name in the Redshift database that is being affected by this notification. */
  view?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDataShareDetailsSchema: Schema<RedshiftDataShareDetails> =
  s.object<RedshiftDataShareDetails>(
    {
      arn: s.string(),
      database: s.string(),
      function: s.optional(s.string()),
      table: s.optional(s.string()),
      schema: s.optional(s.string()),
      view: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        database: "Database",
        function: "Function",
        table: "Table",
        schema: "Schema",
        view: "View",
      },
    },
    { additionalProperties: s.json() },
  );
