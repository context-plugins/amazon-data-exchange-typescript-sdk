import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationExceptionError = {
  /** The message that informs you about what was invalid about the request. */
  message: string;
  /** The unique identifier for the resource that couldn't be found. */
  exceptionCause?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.string(),
      exceptionCause: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        exceptionCause: "ExceptionCause",
      },
    },
    { additionalProperties: s.json() },
  );
