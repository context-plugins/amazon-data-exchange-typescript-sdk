import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLimitExceededException = {
  /** The name of the limit that was reached. */
  limitName?: string;
  /** The value of the exceeded limit. */
  limitValue?: number;
  /** The request has exceeded the quotas imposed by the service. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLimitExceededExceptionSchema: Schema<ServiceLimitExceededException> =
  s.object<ServiceLimitExceededException>(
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
