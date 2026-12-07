import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type V1EventActionsRequestUpdateEventAction = {
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1EventActionsRequestUpdateEventActionSchema: Schema<V1EventActionsRequestUpdateEventAction> =
  s.object<V1EventActionsRequestUpdateEventAction>(
    {
      action: s.optional(s.lazy(() => actionSchema)),
      _keysMap: {
        action: "Action",
      },
    },
    { additionalProperties: s.json() },
  );
