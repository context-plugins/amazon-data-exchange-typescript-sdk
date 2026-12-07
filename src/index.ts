export { AmazonDataExchangeClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Assets } from "./resources/assets.js";
export { DataGrants } from "./resources/data-grants.js";
export { Datasets } from "./resources/datasets.js";
export { EventActions } from "./resources/event-actions.js";
export { Jobs } from "./resources/jobs.js";
export { Operations } from "./resources/operations.js";
export { Revisions } from "./resources/revisions.js";
export { Tags } from "./resources/tags.js";

export {
  acceptDataGrantResponseSchema,
  type AcceptDataGrantResponse,
} from "./models/accept-data-grant-response.js";
export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { actionSchema, type Action } from "./models/action.js";
export { apiGatewayApiAssetSchema, type ApiGatewayApiAsset } from "./models/api-gateway-api-asset.js";
export { assetConfigurationSchema, type AssetConfiguration } from "./models/asset-configuration.js";
export { assetDestinationEntrySchema, type AssetDestinationEntry } from "./models/asset-destination-entry.js";
export { assetDetailsSchema, type AssetDetails } from "./models/asset-details.js";
export { assetEntrySchema, type AssetEntry } from "./models/asset-entry.js";
export { assetSourceEntrySchema, type AssetSourceEntry } from "./models/asset-source-entry.js";
export {
  autoExportRevisionDestinationEntrySchema,
  type AutoExportRevisionDestinationEntry,
} from "./models/auto-export-revision-destination-entry.js";
export {
  autoExportRevisionToS3RequestDetailsSchema,
  type AutoExportRevisionToS3RequestDetails,
} from "./models/auto-export-revision-to-s3-request-details.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createDataGrantResponseSchema,
  type CreateDataGrantResponse,
} from "./models/create-data-grant-response.js";
export {
  createDataSetResponseSchema,
  type CreateDataSetResponse,
} from "./models/create-data-set-response.js";
export {
  createEventActionResponseSchema,
  type CreateEventActionResponse,
} from "./models/create-event-action-response.js";
export { createJobResponseSchema, type CreateJobResponse } from "./models/create-job-response.js";
export {
  createRevisionResponseSchema,
  type CreateRevisionResponse,
} from "./models/create-revision-response.js";
export {
  createS3DataAccessFromS3BucketRequestDetailsSchema,
  type CreateS3DataAccessFromS3BucketRequestDetails,
} from "./models/create-s3-data-access-from-s3-bucket-request-details.js";
export {
  createS3DataAccessFromS3BucketResponseDetailsSchema,
  type CreateS3DataAccessFromS3BucketResponseDetails,
} from "./models/create-s3-data-access-from-s3-bucket-response-details.js";
export {
  dataGrantSummaryEntrySchema,
  type DataGrantSummaryEntry,
} from "./models/data-grant-summary-entry.js";
export { dataSetEntrySchema, type DataSetEntry } from "./models/data-set-entry.js";
export {
  dataUpdateRequestDetailsSchema,
  type DataUpdateRequestDetails,
} from "./models/data-update-request-details.js";
export { databaseLfTagPolicySchema, type DatabaseLfTagPolicy } from "./models/database-lf-tag-policy.js";
export {
  databaseLfTagPolicyAndPermissionsSchema,
  type DatabaseLfTagPolicyAndPermissions,
} from "./models/database-lf-tag-policy-and-permissions.js";
export {
  deprecationRequestDetailsSchema,
  type DeprecationRequestDetails,
} from "./models/deprecation-request-details.js";
export { detailsSchema, type Details } from "./models/details.js";
export { eventSchema, type Event } from "./models/event.js";
export { eventActionEntrySchema, type EventActionEntry } from "./models/event-action-entry.js";
export {
  exportAssetToSignedUrlRequestDetailsSchema,
  type ExportAssetToSignedUrlRequestDetails,
} from "./models/export-asset-to-signed-url-request-details.js";
export {
  exportAssetToSignedUrlResponseDetailsSchema,
  type ExportAssetToSignedUrlResponseDetails,
} from "./models/export-asset-to-signed-url-response-details.js";
export {
  exportAssetsToS3RequestDetailsSchema,
  type ExportAssetsToS3RequestDetails,
} from "./models/export-assets-to-s3-request-details.js";
export {
  exportAssetsToS3ResponseDetailsSchema,
  type ExportAssetsToS3ResponseDetails,
} from "./models/export-assets-to-s3-response-details.js";
export {
  exportRevisionsToS3RequestDetailsSchema,
  type ExportRevisionsToS3RequestDetails,
} from "./models/export-revisions-to-s3-request-details.js";
export {
  exportRevisionsToS3ResponseDetailsSchema,
  type ExportRevisionsToS3ResponseDetails,
} from "./models/export-revisions-to-s3-response-details.js";
export {
  exportServerSideEncryptionSchema,
  type ExportServerSideEncryption,
} from "./models/export-server-side-encryption.js";
export { getAssetResponseSchema, type GetAssetResponse } from "./models/get-asset-response.js";
export { getDataGrantResponseSchema, type GetDataGrantResponse } from "./models/get-data-grant-response.js";
export { getDataSetResponseSchema, type GetDataSetResponse } from "./models/get-data-set-response.js";
export {
  getEventActionResponseSchema,
  type GetEventActionResponse,
} from "./models/get-event-action-response.js";
export { getJobResponseSchema, type GetJobResponse } from "./models/get-job-response.js";
export {
  getReceivedDataGrantResponseSchema,
  type GetReceivedDataGrantResponse,
} from "./models/get-received-data-grant-response.js";
export { getRevisionResponseSchema, type GetRevisionResponse } from "./models/get-revision-response.js";
export {
  importAssetFromApiGatewayApiRequestDetailsSchema,
  type ImportAssetFromApiGatewayApiRequestDetails,
} from "./models/import-asset-from-api-gateway-api-request-details.js";
export {
  importAssetFromApiGatewayApiResponseDetailsSchema,
  type ImportAssetFromApiGatewayApiResponseDetails,
} from "./models/import-asset-from-api-gateway-api-response-details.js";
export {
  importAssetFromSignedUrlJobErrorDetailsSchema,
  type ImportAssetFromSignedUrlJobErrorDetails,
} from "./models/import-asset-from-signed-url-job-error-details.js";
export {
  importAssetFromSignedUrlRequestDetailsSchema,
  type ImportAssetFromSignedUrlRequestDetails,
} from "./models/import-asset-from-signed-url-request-details.js";
export {
  importAssetFromSignedUrlResponseDetailsSchema,
  type ImportAssetFromSignedUrlResponseDetails,
} from "./models/import-asset-from-signed-url-response-details.js";
export {
  importAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
  type ImportAssetsFromLakeFormationTagPolicyRequestDetails,
} from "./models/import-assets-from-lake-formation-tag-policy-request-details.js";
export {
  importAssetsFromLakeFormationTagPolicyResponseDetailsSchema,
  type ImportAssetsFromLakeFormationTagPolicyResponseDetails,
} from "./models/import-assets-from-lake-formation-tag-policy-response-details.js";
export {
  importAssetsFromRedshiftDataSharesRequestDetailsSchema,
  type ImportAssetsFromRedshiftDataSharesRequestDetails,
} from "./models/import-assets-from-redshift-data-shares-request-details.js";
export {
  importAssetsFromRedshiftDataSharesResponseDetailsSchema,
  type ImportAssetsFromRedshiftDataSharesResponseDetails,
} from "./models/import-assets-from-redshift-data-shares-response-details.js";
export {
  importAssetsFromS3RequestDetailsSchema,
  type ImportAssetsFromS3RequestDetails,
} from "./models/import-assets-from-s3-request-details.js";
export {
  importAssetsFromS3ResponseDetailsSchema,
  type ImportAssetsFromS3ResponseDetails,
} from "./models/import-assets-from-s3-response-details.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export { jobEntrySchema, type JobEntry } from "./models/job-entry.js";
export { jobErrorSchema, type JobError } from "./models/job-error.js";
export { kmsKeyToGrantSchema, type KmsKeyToGrant } from "./models/kms-key-to-grant.js";
export { lfResourceDetailsSchema, type LfResourceDetails } from "./models/lf-resource-details.js";
export { lfTagSchema, type LfTag } from "./models/lf-tag.js";
export { lfTagPolicyDetailsSchema, type LfTagPolicyDetails } from "./models/lf-tag-policy-details.js";
export {
  lakeFormationDataPermissionAssetSchema,
  type LakeFormationDataPermissionAsset,
} from "./models/lake-formation-data-permission-asset.js";
export {
  lakeFormationDataPermissionDetailsSchema,
  type LakeFormationDataPermissionDetails,
} from "./models/lake-formation-data-permission-details.js";
export {
  lakeFormationTagPolicyDetailsSchema,
  type LakeFormationTagPolicyDetails,
} from "./models/lake-formation-tag-policy-details.js";
export {
  listDataGrantsResponseSchema,
  type ListDataGrantsResponse,
} from "./models/list-data-grants-response.js";
export {
  listDataSetRevisionsResponseSchema,
  type ListDataSetRevisionsResponse,
} from "./models/list-data-set-revisions-response.js";
export { listDataSetsResponseSchema, type ListDataSetsResponse } from "./models/list-data-sets-response.js";
export {
  listEventActionsResponseSchema,
  type ListEventActionsResponse,
} from "./models/list-event-actions-response.js";
export { listJobsResponseSchema, type ListJobsResponse } from "./models/list-jobs-response.js";
export {
  listReceivedDataGrantsResponseSchema,
  type ListReceivedDataGrantsResponse,
} from "./models/list-received-data-grants-response.js";
export {
  listRevisionAssetsResponseSchema,
  type ListRevisionAssetsResponse,
} from "./models/list-revision-assets-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { notificationDetailsSchema, type NotificationDetails } from "./models/notification-details.js";
export { originDetailsSchema, type OriginDetails } from "./models/origin-details.js";
export {
  receivedDataGrantSummariesEntrySchema,
  type ReceivedDataGrantSummariesEntry,
} from "./models/received-data-grant-summaries-entry.js";
export {
  redshiftDataShareAssetSchema,
  type RedshiftDataShareAsset,
} from "./models/redshift-data-share-asset.js";
export {
  redshiftDataShareAssetSourceEntrySchema,
  type RedshiftDataShareAssetSourceEntry,
} from "./models/redshift-data-share-asset-source-entry.js";
export {
  redshiftDataShareDetailsSchema,
  type RedshiftDataShareDetails,
} from "./models/redshift-data-share-details.js";
export { requestDetailsSchema, type RequestDetails } from "./models/request-details.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { responseDetailsSchema, type ResponseDetails } from "./models/response-details.js";
export {
  revisionDestinationEntrySchema,
  type RevisionDestinationEntry,
} from "./models/revision-destination-entry.js";
export { revisionEntrySchema, type RevisionEntry } from "./models/revision-entry.js";
export { revisionPublishedSchema, type RevisionPublished } from "./models/revision-published.js";
export {
  revokeRevisionResponseSchema,
  type RevokeRevisionResponse,
} from "./models/revoke-revision-response.js";
export { s3DataAccessAssetSchema, type S3DataAccessAsset } from "./models/s3-data-access-asset.js";
export {
  s3DataAccessAssetSourceEntrySchema,
  type S3DataAccessAssetSourceEntry,
} from "./models/s3-data-access-asset-source-entry.js";
export { s3DataAccessDetailsSchema, type S3DataAccessDetails } from "./models/s3-data-access-details.js";
export { s3SnapshotAssetSchema, type S3SnapshotAsset } from "./models/s3-snapshot-asset.js";
export { schemaChangeDetailsSchema, type SchemaChangeDetails } from "./models/schema-change-details.js";
export {
  schemaChangeRequestDetailsSchema,
  type SchemaChangeRequestDetails,
} from "./models/schema-change-request-details.js";
export { scopeDetailsSchema, type ScopeDetails } from "./models/scope-details.js";
export { sendApiAssetResponseSchema, type SendApiAssetResponse } from "./models/send-api-asset-response.js";
export {
  serviceLimitExceededExceptionSchema,
  type ServiceLimitExceededException,
} from "./models/service-limit-exceeded-exception.js";
export {
  serviceLimitExceededExceptionErrorSchema,
  type ServiceLimitExceededExceptionError,
} from "./models/service-limit-exceeded-exception-error.js";
export { tableLfTagPolicySchema, type TableLfTagPolicy } from "./models/table-lf-tag-policy.js";
export {
  tableLfTagPolicyAndPermissionsSchema,
  type TableLfTagPolicyAndPermissions,
} from "./models/table-lf-tag-policy-and-permissions.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { updateAssetResponseSchema, type UpdateAssetResponse } from "./models/update-asset-response.js";
export {
  updateDataSetResponseSchema,
  type UpdateDataSetResponse,
} from "./models/update-data-set-response.js";
export {
  updateEventActionResponseSchema,
  type UpdateEventActionResponse,
} from "./models/update-event-action-response.js";
export {
  updateRevisionResponseSchema,
  type UpdateRevisionResponse,
} from "./models/update-revision-response.js";
export { v1DataGrantsRequestSchema, type V1DataGrantsRequest } from "./models/v1-data-grants-request.js";
export {
  v1DataSetsNotificationRequestSchema,
  type V1DataSetsNotificationRequest,
} from "./models/v1-data-sets-notification-request.js";
export { v1DataSetsRequestSchema, type V1DataSetsRequest } from "./models/v1-data-sets-request.js";
export {
  v1DataSetsRequestUpdateDataSetSchema,
  type V1DataSetsRequestUpdateDataSet,
} from "./models/v1-data-sets-request-update-data-set.js";
export {
  v1DataSetsRevisionsAssetsAssetIdRequestSchema,
  type V1DataSetsRevisionsAssetsAssetIdRequest,
} from "./models/v1-data-sets-revisions-assets-asset-id-request.js";
export {
  v1DataSetsRevisionsRequestSchema,
  type V1DataSetsRevisionsRequest,
} from "./models/v1-data-sets-revisions-request.js";
export {
  v1DataSetsRevisionsRequestUpdateRevisionSchema,
  type V1DataSetsRevisionsRequestUpdateRevision,
} from "./models/v1-data-sets-revisions-request-update-revision.js";
export {
  v1DataSetsRevisionsRevokeRequestSchema,
  type V1DataSetsRevisionsRevokeRequest,
} from "./models/v1-data-sets-revisions-revoke-request.js";
export {
  v1EventActionsRequestSchema,
  type V1EventActionsRequest,
} from "./models/v1-event-actions-request.js";
export {
  v1EventActionsRequestUpdateEventActionSchema,
  type V1EventActionsRequestUpdateEventAction,
} from "./models/v1-event-actions-request-update-event-action.js";
export { v1JobsRequestSchema, type V1JobsRequest } from "./models/v1-jobs-request.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";

export {
  CoreError as AmazonDataExchangeError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
