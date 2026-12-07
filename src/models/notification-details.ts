import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataUpdateRequestDetailsSchema,
  type DataUpdateRequestDetails,
} from "./data-update-request-details.js";
import {
  deprecationRequestDetailsSchema,
  type DeprecationRequestDetails,
} from "./deprecation-request-details.js";
import {
  schemaChangeRequestDetailsSchema,
  type SchemaChangeRequestDetails,
} from "./schema-change-request-details.js";

export type NotificationDetails = {
  dataUpdate?: DataUpdateRequestDetails;
  deprecation?: DeprecationRequestDetails;
  schemaChange?: SchemaChangeRequestDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationDetailsSchema: Schema<NotificationDetails> = s.object<NotificationDetails>(
  {
    dataUpdate: s.optional(s.lazy(() => dataUpdateRequestDetailsSchema)),
    deprecation: s.optional(s.lazy(() => deprecationRequestDetailsSchema)),
    schemaChange: s.optional(s.lazy(() => schemaChangeRequestDetailsSchema)),
    _keysMap: {
      dataUpdate: "DataUpdate",
      deprecation: "Deprecation",
      schemaChange: "SchemaChange",
    },
  },
  { additionalProperties: s.json() },
);
