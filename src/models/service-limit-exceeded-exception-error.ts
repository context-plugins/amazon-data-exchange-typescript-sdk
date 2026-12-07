import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLimitExceededExceptionError = {
  /** The name of the limit that was reached. */
  limitName?: string;
  /** The value of the exceeded limit. */
  limitValue?: number;
  /** The request has exceeded the quotas imposed by the service. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLimitExceededExceptionErrorSchema: Schema<ServiceLimitExceededExceptionError> =
  s.object<ServiceLimitExceededExceptionError>(
    {
      limitName: s.optional(s.string()),
      limitValue: s.optional(s.float64()),
      message: s.string(),
      _keysMap: {
        limitName: "LimitName",
        limitValue: "LimitValue",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
