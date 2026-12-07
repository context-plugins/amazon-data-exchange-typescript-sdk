import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DataSetsRevisionsRevokeRequest = {
  /**
   * A required comment to inform subscribers of the reason their access to the revision was
   * revoked.
   */
  revocationComment: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DataSetsRevisionsRevokeRequestSchema: Schema<V1DataSetsRevisionsRevokeRequest> =
  s.object<V1DataSetsRevisionsRevokeRequest>(
    {
      revocationComment: s.string(),
      _keysMap: {
        revocationComment: "RevocationComment",
      },
    },
    { additionalProperties: s.json() },
  );
