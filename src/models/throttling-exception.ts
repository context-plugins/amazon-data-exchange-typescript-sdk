import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingException = {
  /** The limit on the number of requests per second was exceeded. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionSchema: Schema<ThrottlingException> = s.object<ThrottlingException>(
  {
    message: s.string(),
    _keysMap: {
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
