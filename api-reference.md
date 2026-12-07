# Reference

> Source: [AmazonDataExchangeClient](src/client.ts)

## Assets

> Source: [Assets](src/resources/assets.ts)

<details>
<summary><code>deleteAsset(request: Assets.DeleteAssetRequest, options?: RequestOptions): ApiPromise&lt;string, Assets.DeleteAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation deletes an asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.deleteAsset({
    assetId: "some example string",
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Assets.DeleteAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .deleteAsset({
    assetId: "some example string",
    dataSetId: "some example string",
    revisionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The unique identifier for an asset. |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.deleteAsset(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Assets.DeleteAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.deleteAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Assets.DeleteAssetError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAsset(request: Assets.GetAssetRequest, options?: RequestOptions): ApiPromise&lt;GetAssetResponse, Assets.GetAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about an asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.getAsset({
    assetId: "some example string",
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type GetAssetResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.GetAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .getAsset({
    assetId: "some example string",
    dataSetId: "some example string",
    revisionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The unique identifier for an asset. |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.getAsset(request)`

- **OnSuccess**: <code>[GetAssetResponse](src/models/get-asset-response.ts)</code>
- **OnError**: throws <code>[Assets.GetAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.getAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssetResponse, Assets.GetAssetError&gt;</code>, with `result.value` of type <code>[GetAssetResponse](src/models/get-asset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRevisionAssets(request: Assets.ListRevisionAssetsRequest, options?: RequestOptions): ApiPromise&lt;ListRevisionAssetsResponse, Assets.ListRevisionAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists a revision's assets sorted alphabetically in descending order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.listRevisionAssets({
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type ListRevisionAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.ListRevisionAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .listRevisionAssets({ dataSetId: "some example string", revisionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRevisionAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned by a single call. |
| <code>nextToken?</code> | <code>string</code> | The token value retrieved from a previous call to access the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.listRevisionAssets(request)`

- **OnSuccess**: <code>[ListRevisionAssetsResponse](src/models/list-revision-assets-response.ts)</code>
- **OnError**: throws <code>[Assets.ListRevisionAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.listRevisionAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRevisionAssetsResponse, Assets.ListRevisionAssetsError&gt;</code>, with `result.value` of type <code>[ListRevisionAssetsResponse](src/models/list-revision-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAsset(request: Assets.UpdateAssetRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssetResponse, Assets.UpdateAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation updates an asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.updateAsset({
    assetId: "some example string",
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAssetResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.UpdateAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .updateAsset({
    assetId: "some example string",
    dataSetId: "some example string",
    revisionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The unique identifier for an asset. |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |
| <code>body?</code> | <code>[V1DataSetsRevisionsAssetsAssetIdRequest](src/models/v1-data-sets-revisions-assets-asset-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.updateAsset(request)`

- **OnSuccess**: <code>[UpdateAssetResponse](src/models/update-asset-response.ts)</code>
- **OnError**: throws <code>[Assets.UpdateAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.updateAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssetResponse, Assets.UpdateAssetError&gt;</code>, with `result.value` of type <code>[UpdateAssetResponse](src/models/update-asset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataGrants

> Source: [DataGrants](src/resources/data-grants.ts)

<details>
<summary><code>createDataGrant(request?: DataGrants.CreateDataGrantRequest, options?: RequestOptions): ApiPromise&lt;CreateDataGrantResponse, DataGrants.CreateDataGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation creates a data grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataGrants.createDataGrant();
  // TODO: Handle 'response' of type CreateDataGrantResponse
} catch (err) {
  // TODO: Handle 'err' of type DataGrants.CreateDataGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataGrants.createDataGrant().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataGrantResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1DataGrantsRequest](src/models/v1-data-grants-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataGrants.createDataGrant(request)`

- **OnSuccess**: <code>[CreateDataGrantResponse](src/models/create-data-grant-response.ts)</code>
- **OnError**: throws <code>[DataGrants.CreateDataGrantError](src/resources/data-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataGrants.createDataGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataGrantResponse, DataGrants.CreateDataGrantError&gt;</code>, with `result.value` of type <code>[CreateDataGrantResponse](src/models/create-data-grant-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataGrant(request: DataGrants.DeleteDataGrantRequest, options?: RequestOptions): ApiPromise&lt;string, DataGrants.DeleteDataGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation deletes a data grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataGrants.deleteDataGrant({ dataGrantId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type DataGrants.DeleteDataGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataGrants.deleteDataGrant({ dataGrantId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataGrantId</code> | <code>string</code> | The ID of the data grant to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataGrants.deleteDataGrant(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[DataGrants.DeleteDataGrantError](src/resources/data-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataGrants.deleteDataGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, DataGrants.DeleteDataGrantError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataGrant(request: DataGrants.GetDataGrantRequest, options?: RequestOptions): ApiPromise&lt;GetDataGrantResponse, DataGrants.GetDataGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about a data grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataGrants.getDataGrant({ dataGrantId: "some example string" });
  // TODO: Handle 'response' of type GetDataGrantResponse
} catch (err) {
  // TODO: Handle 'err' of type DataGrants.GetDataGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataGrants.getDataGrant({ dataGrantId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataGrantResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataGrantId</code> | <code>string</code> | The ID of the data grant. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataGrants.getDataGrant(request)`

- **OnSuccess**: <code>[GetDataGrantResponse](src/models/get-data-grant-response.ts)</code>
- **OnError**: throws <code>[DataGrants.GetDataGrantError](src/resources/data-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataGrants.getDataGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataGrantResponse, DataGrants.GetDataGrantError&gt;</code>, with `result.value` of type <code>[GetDataGrantResponse](src/models/get-data-grant-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataGrants(request?: DataGrants.ListDataGrantsRequest, options?: RequestOptions): ApiPromise&lt;ListDataGrantsResponse, DataGrants.ListDataGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about all data grants.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataGrants.listDataGrants();
  // TODO: Handle 'response' of type ListDataGrantsResponse
} catch (err) {
  // TODO: Handle 'err' of type DataGrants.ListDataGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataGrants.listDataGrants().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataGrantsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be included in the next page. |
| <code>nextToken?</code> | <code>string</code> | The pagination token used to retrieve the next page of results for this operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataGrants.listDataGrants(request)`

- **OnSuccess**: <code>[ListDataGrantsResponse](src/models/list-data-grants-response.ts)</code>
- **OnError**: throws <code>[DataGrants.ListDataGrantsError](src/resources/data-grants.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataGrants.listDataGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataGrantsResponse, DataGrants.ListDataGrantsError&gt;</code>, with `result.value` of type <code>[ListDataGrantsResponse](src/models/list-data-grants-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Datasets

> Source: [Datasets](src/resources/datasets.ts)

<details>
<summary><code>createDataSet(request?: Datasets.CreateDataSetRequest, options?: RequestOptions): ApiPromise&lt;CreateDataSetResponse, Datasets.CreateDataSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation creates a data set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.createDataSet();
  // TODO: Handle 'response' of type CreateDataSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.CreateDataSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.createDataSet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1DataSetsRequest](src/models/v1-data-sets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.createDataSet(request)`

- **OnSuccess**: <code>[CreateDataSetResponse](src/models/create-data-set-response.ts)</code>
- **OnError**: throws <code>[Datasets.CreateDataSetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.createDataSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataSetResponse, Datasets.CreateDataSetError&gt;</code>, with `result.value` of type <code>[CreateDataSetResponse](src/models/create-data-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataSet(request: Datasets.DeleteDataSetRequest, options?: RequestOptions): ApiPromise&lt;string, Datasets.DeleteDataSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation deletes a data set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.deleteDataSet({ dataSetId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Datasets.DeleteDataSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.deleteDataSet({ dataSetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.deleteDataSet(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Datasets.DeleteDataSetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.deleteDataSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Datasets.DeleteDataSetError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataSet(request: Datasets.GetDataSetRequest, options?: RequestOptions): ApiPromise&lt;GetDataSetResponse, Datasets.GetDataSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about a data set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.getDataSet({ dataSetId: "some example string" });
  // TODO: Handle 'response' of type GetDataSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.GetDataSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.getDataSet({ dataSetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.getDataSet(request)`

- **OnSuccess**: <code>[GetDataSetResponse](src/models/get-data-set-response.ts)</code>
- **OnError**: throws <code>[Datasets.GetDataSetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.getDataSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataSetResponse, Datasets.GetDataSetError&gt;</code>, with `result.value` of type <code>[GetDataSetResponse](src/models/get-data-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSets(request?: Datasets.ListDataSetsRequest, options?: RequestOptions): ApiPromise&lt;ListDataSetsResponse, Datasets.ListDataSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists your data sets. When listing by origin OWNED, results are sorted by CreatedAt in descending order. When listing by origin ENTITLED, there is no order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.listDataSets();
  // TODO: Handle 'response' of type ListDataSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.ListDataSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.listDataSets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned by a single call. |
| <code>nextToken?</code> | <code>string</code> | The token value retrieved from a previous call to access the next page of results. |
| <code>origin?</code> | <code>string</code> | A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.listDataSets(request)`

- **OnSuccess**: <code>[ListDataSetsResponse](src/models/list-data-sets-response.ts)</code>
- **OnError**: throws <code>[Datasets.ListDataSetsError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.listDataSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSetsResponse, Datasets.ListDataSetsError&gt;</code>, with `result.value` of type <code>[ListDataSetsResponse](src/models/list-data-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataSet(request: Datasets.UpdateDataSetRequest, options?: RequestOptions): ApiPromise&lt;UpdateDataSetResponse, Datasets.UpdateDataSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation updates a data set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.updateDataSet({ dataSetId: "some example string" });
  // TODO: Handle 'response' of type UpdateDataSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.UpdateDataSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.updateDataSet({ dataSetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDataSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>body?</code> | <code>[V1DataSetsRequestUpdateDataSet](src/models/v1-data-sets-request-update-data-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.updateDataSet(request)`

- **OnSuccess**: <code>[UpdateDataSetResponse](src/models/update-data-set-response.ts)</code>
- **OnError**: throws <code>[Datasets.UpdateDataSetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.updateDataSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDataSetResponse, Datasets.UpdateDataSetError&gt;</code>, with `result.value` of type <code>[UpdateDataSetResponse](src/models/update-data-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventActions

> Source: [EventActions](src/resources/event-actions.ts)

<details>
<summary><code>createEventAction(request?: EventActions.CreateEventActionRequest, options?: RequestOptions): ApiPromise&lt;CreateEventActionResponse, EventActions.CreateEventActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation creates an event action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventActions.createEventAction();
  // TODO: Handle 'response' of type CreateEventActionResponse
} catch (err) {
  // TODO: Handle 'err' of type EventActions.CreateEventActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventActions.createEventAction().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEventActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1EventActionsRequest](src/models/v1-event-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventActions.createEventAction(request)`

- **OnSuccess**: <code>[CreateEventActionResponse](src/models/create-event-action-response.ts)</code>
- **OnError**: throws <code>[EventActions.CreateEventActionError](src/resources/event-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventActions.createEventAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEventActionResponse, EventActions.CreateEventActionError&gt;</code>, with `result.value` of type <code>[CreateEventActionResponse](src/models/create-event-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventAction(request: EventActions.DeleteEventActionRequest, options?: RequestOptions): ApiPromise&lt;string, EventActions.DeleteEventActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation deletes the event action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventActions.deleteEventAction({ eventActionId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type EventActions.DeleteEventActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventActions
  .deleteEventAction({ eventActionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventActionId</code> | <code>string</code> | The unique identifier for the event action. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventActions.deleteEventAction(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[EventActions.DeleteEventActionError](src/resources/event-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventActions.deleteEventAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, EventActions.DeleteEventActionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventAction(request: EventActions.GetEventActionRequest, options?: RequestOptions): ApiPromise&lt;GetEventActionResponse, EventActions.GetEventActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation retrieves information about an event action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventActions.getEventAction({ eventActionId: "some example string" });
  // TODO: Handle 'response' of type GetEventActionResponse
} catch (err) {
  // TODO: Handle 'err' of type EventActions.GetEventActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventActions
  .getEventAction({ eventActionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEventActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventActionId</code> | <code>string</code> | The unique identifier for the event action. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventActions.getEventAction(request)`

- **OnSuccess**: <code>[GetEventActionResponse](src/models/get-event-action-response.ts)</code>
- **OnError**: throws <code>[EventActions.GetEventActionError](src/resources/event-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventActions.getEventAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEventActionResponse, EventActions.GetEventActionError&gt;</code>, with `result.value` of type <code>[GetEventActionResponse](src/models/get-event-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventActions(request?: EventActions.ListEventActionsRequest, options?: RequestOptions): ApiPromise&lt;ListEventActionsResponse, EventActions.ListEventActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists your event actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventActions.listEventActions();
  // TODO: Handle 'response' of type ListEventActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type EventActions.ListEventActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventActions.listEventActions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEventActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventSourceId?</code> | <code>string</code> | The unique identifier for the event source. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned by a single call. |
| <code>nextToken?</code> | <code>string</code> | The token value retrieved from a previous call to access the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventActions.listEventActions(request)`

- **OnSuccess**: <code>[ListEventActionsResponse](src/models/list-event-actions-response.ts)</code>
- **OnError**: throws <code>[EventActions.ListEventActionsError](src/resources/event-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventActions.listEventActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEventActionsResponse, EventActions.ListEventActionsError&gt;</code>, with `result.value` of type <code>[ListEventActionsResponse](src/models/list-event-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEventAction(request: EventActions.UpdateEventActionRequest, options?: RequestOptions): ApiPromise&lt;UpdateEventActionResponse, EventActions.UpdateEventActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation updates the event action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventActions.updateEventAction({ eventActionId: "some example string" });
  // TODO: Handle 'response' of type UpdateEventActionResponse
} catch (err) {
  // TODO: Handle 'err' of type EventActions.UpdateEventActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventActions
  .updateEventAction({ eventActionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEventActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventActionId</code> | <code>string</code> | The unique identifier for the event action. |
| <code>body?</code> | <code>[V1EventActionsRequestUpdateEventAction](src/models/v1-event-actions-request-update-event-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventActions.updateEventAction(request)`

- **OnSuccess**: <code>[UpdateEventActionResponse](src/models/update-event-action-response.ts)</code>
- **OnError**: throws <code>[EventActions.UpdateEventActionError](src/resources/event-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventActions.updateEventAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEventActionResponse, EventActions.UpdateEventActionError&gt;</code>, with `result.value` of type <code>[UpdateEventActionResponse](src/models/update-event-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>cancelJob(request: Jobs.CancelJobRequest, options?: RequestOptions): ApiPromise&lt;string, Jobs.CancelJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation cancels a job. Jobs can be cancelled only when they are in the WAITING state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.cancelJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CancelJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.cancelJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier for a job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.cancelJob(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Jobs.CancelJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.cancelJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Jobs.CancelJobError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createJob(request?: Jobs.CreateJobRequest, options?: RequestOptions): ApiPromise&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation creates a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.createJob();
  // TODO: Handle 'response' of type CreateJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CreateJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.createJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V1JobsRequest](src/models/v1-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.createJob(request)`

- **OnSuccess**: <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.CreateJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.createJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code>, with `result.value` of type <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise&lt;GetJobResponse, Jobs.GetJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type GetJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.getJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier for a job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getJob(request)`

- **OnSuccess**: <code>[GetJobResponse](src/models/get-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.GetJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobResponse, Jobs.GetJobError&gt;</code>, with `result.value` of type <code>[GetJobResponse](src/models/get-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobs(request?: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists your jobs sorted by CreatedAt in descending order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobs();
  // TODO: Handle 'response' of type ListJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId?</code> | <code>string</code> | The unique identifier for a data set. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned by a single call. |
| <code>nextToken?</code> | <code>string</code> | The token value retrieved from a previous call to access the next page of results. |
| <code>revisionId?</code> | <code>string</code> | The unique identifier for a revision. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobs(request)`

- **OnSuccess**: <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code>, with `result.value` of type <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startJob(request: Jobs.StartJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Jobs.StartJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation starts a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.startJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StartJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.startJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier for a job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.startJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Jobs.StartJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.startJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Jobs.StartJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>acceptDataGrant(request: Operations.AcceptDataGrantRequest, options?: RequestOptions): ApiPromise&lt;AcceptDataGrantResponse, Operations.AcceptDataGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation accepts a data grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.acceptDataGrant({ dataGrantArn: "some example string" });
  // TODO: Handle 'response' of type AcceptDataGrantResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcceptDataGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.acceptDataGrant({ dataGrantArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptDataGrantResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataGrantArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the data grant to accept. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acceptDataGrant(request)`

- **OnSuccess**: <code>[AcceptDataGrantResponse](src/models/accept-data-grant-response.ts)</code>
- **OnError**: throws <code>[Operations.AcceptDataGrantError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acceptDataGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptDataGrantResponse, Operations.AcceptDataGrantError&gt;</code>, with `result.value` of type <code>[AcceptDataGrantResponse](src/models/accept-data-grant-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReceivedDataGrant(request: Operations.GetReceivedDataGrantRequest, options?: RequestOptions): ApiPromise&lt;GetReceivedDataGrantResponse, Operations.GetReceivedDataGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about a received data grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getReceivedDataGrant({ dataGrantArn: "some example string" });
  // TODO: Handle 'response' of type GetReceivedDataGrantResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetReceivedDataGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getReceivedDataGrant({ dataGrantArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReceivedDataGrantResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataGrantArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the data grant. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getReceivedDataGrant(request)`

- **OnSuccess**: <code>[GetReceivedDataGrantResponse](src/models/get-received-data-grant-response.ts)</code>
- **OnError**: throws <code>[Operations.GetReceivedDataGrantError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getReceivedDataGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReceivedDataGrantResponse, Operations.GetReceivedDataGrantError&gt;</code>, with `result.value` of type <code>[GetReceivedDataGrantResponse](src/models/get-received-data-grant-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReceivedDataGrants(request?: Operations.ListReceivedDataGrantsRequest, options?: RequestOptions): ApiPromise&lt;ListReceivedDataGrantsResponse, Operations.ListReceivedDataGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about all received data grants.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listReceivedDataGrants();
  // TODO: Handle 'response' of type ListReceivedDataGrantsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListReceivedDataGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listReceivedDataGrants().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReceivedDataGrantsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be included in the next page. |
| <code>nextToken?</code> | <code>string</code> | The pagination token used to retrieve the next page of results for this operation. |
| <code>acceptanceState?</code> | <code>string[]</code> | The acceptance state of the data grants to list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listReceivedDataGrants(request)`

- **OnSuccess**: <code>[ListReceivedDataGrantsResponse](src/models/list-received-data-grants-response.ts)</code>
- **OnError**: throws <code>[Operations.ListReceivedDataGrantsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listReceivedDataGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReceivedDataGrantsResponse, Operations.ListReceivedDataGrantsError&gt;</code>, with `result.value` of type <code>[ListReceivedDataGrantsResponse](src/models/list-received-data-grants-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeRevision(request: Operations.RevokeRevisionRequest, options?: RequestOptions): ApiPromise&lt;RevokeRevisionResponse, Operations.RevokeRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation revokes subscribers' access to a revision.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.revokeRevision({
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type RevokeRevisionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RevokeRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .revokeRevision({ dataSetId: "some example string", revisionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RevokeRevisionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |
| <code>body?</code> | <code>[V1DataSetsRevisionsRevokeRequest](src/models/v1-data-sets-revisions-revoke-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.revokeRevision(request)`

- **OnSuccess**: <code>[RevokeRevisionResponse](src/models/revoke-revision-response.ts)</code>
- **OnError**: throws <code>[Operations.RevokeRevisionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.revokeRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RevokeRevisionResponse, Operations.RevokeRevisionError&gt;</code>, with `result.value` of type <code>[RevokeRevisionResponse](src/models/revoke-revision-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendApiAsset(request: Operations.SendApiAssetRequest, options?: RequestOptions): ApiPromise&lt;SendApiAssetResponse, Operations.SendApiAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation invokes an API Gateway API asset. The request is proxied to the provider’s API Gateway API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.sendApiAsset({
    xAmznDataexchangeAssetId: "some example string",
    xAmznDataexchangeDataSetId: "some example string",
    xAmznDataexchangeRevisionId: "some example string",
  });
  // TODO: Handle 'response' of type SendApiAssetResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendApiAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .sendApiAsset({
    xAmznDataexchangeAssetId: "some example string",
    xAmznDataexchangeDataSetId: "some example string",
    xAmznDataexchangeRevisionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SendApiAssetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznDataexchangeAssetId</code> | <code>string</code> | Asset ID value for the API request. |
| <code>xAmznDataexchangeDataSetId</code> | <code>string</code> | Data set ID value for the API request. |
| <code>xAmznDataexchangeRevisionId</code> | <code>string</code> | Revision ID value for the API request. |
| <code>xAmznDataexchangeHttpMethod?</code> | <code>string</code> | HTTP method value for the API request. Alternatively, you can use the appropriate verb in your request. |
| <code>xAmznDataexchangePath?</code> | <code>string</code> | URI path value for the API request. Alternatively, you can set the URI path directly by invoking /v1/{pathValue}. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendApiAsset(request)`

- **OnSuccess**: <code>[SendApiAssetResponse](src/models/send-api-asset-response.ts)</code>
- **OnError**: throws <code>[Operations.SendApiAssetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendApiAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SendApiAssetResponse, Operations.SendApiAssetError&gt;</code>, with `result.value` of type <code>[SendApiAssetResponse](src/models/send-api-asset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendDataSetNotification(request: Operations.SendDataSetNotificationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.SendDataSetNotificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The type of event associated with the data set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.sendDataSetNotification({ dataSetId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendDataSetNotificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .sendDataSetNotification({ dataSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | Affected data set of the notification. |
| <code>body?</code> | <code>[V1DataSetsNotificationRequest](src/models/v1-data-sets-notification-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendDataSetNotification(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.SendDataSetNotificationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendDataSetNotification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.SendDataSetNotificationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Revisions

> Source: [Revisions](src/resources/revisions.ts)

<details>
<summary><code>createRevision(request: Revisions.CreateRevisionRequest, options?: RequestOptions): ApiPromise&lt;CreateRevisionResponse, Revisions.CreateRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation creates a revision for a data set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.createRevision({ dataSetId: "some example string" });
  // TODO: Handle 'response' of type CreateRevisionResponse
} catch (err) {
  // TODO: Handle 'err' of type Revisions.CreateRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions.createRevision({ dataSetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRevisionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>body?</code> | <code>[V1DataSetsRevisionsRequest](src/models/v1-data-sets-revisions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.createRevision(request)`

- **OnSuccess**: <code>[CreateRevisionResponse](src/models/create-revision-response.ts)</code>
- **OnError**: throws <code>[Revisions.CreateRevisionError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.createRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRevisionResponse, Revisions.CreateRevisionError&gt;</code>, with `result.value` of type <code>[CreateRevisionResponse](src/models/create-revision-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRevision(request: Revisions.DeleteRevisionRequest, options?: RequestOptions): ApiPromise&lt;string, Revisions.DeleteRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation deletes a revision.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.deleteRevision({
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Revisions.DeleteRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .deleteRevision({ dataSetId: "some example string", revisionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.deleteRevision(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Revisions.DeleteRevisionError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.deleteRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Revisions.DeleteRevisionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRevision(request: Revisions.GetRevisionRequest, options?: RequestOptions): ApiPromise&lt;GetRevisionResponse, Revisions.GetRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns information about a revision.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.getRevision({
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type GetRevisionResponse
} catch (err) {
  // TODO: Handle 'err' of type Revisions.GetRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .getRevision({ dataSetId: "some example string", revisionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRevisionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.getRevision(request)`

- **OnSuccess**: <code>[GetRevisionResponse](src/models/get-revision-response.ts)</code>
- **OnError**: throws <code>[Revisions.GetRevisionError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.getRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRevisionResponse, Revisions.GetRevisionError&gt;</code>, with `result.value` of type <code>[GetRevisionResponse](src/models/get-revision-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSetRevisions(request: Revisions.ListDataSetRevisionsRequest, options?: RequestOptions): ApiPromise&lt;ListDataSetRevisionsResponse, Revisions.ListDataSetRevisionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists a data set's revisions sorted by CreatedAt in descending order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.listDataSetRevisions({ dataSetId: "some example string" });
  // TODO: Handle 'response' of type ListDataSetRevisionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Revisions.ListDataSetRevisionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .listDataSetRevisions({ dataSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSetRevisionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned by a single call. |
| <code>nextToken?</code> | <code>string</code> | The token value retrieved from a previous call to access the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.listDataSetRevisions(request)`

- **OnSuccess**: <code>[ListDataSetRevisionsResponse](src/models/list-data-set-revisions-response.ts)</code>
- **OnError**: throws <code>[Revisions.ListDataSetRevisionsError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.listDataSetRevisions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSetRevisionsResponse, Revisions.ListDataSetRevisionsError&gt;</code>, with `result.value` of type <code>[ListDataSetRevisionsResponse](src/models/list-data-set-revisions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRevision(request: Revisions.UpdateRevisionRequest, options?: RequestOptions): ApiPromise&lt;UpdateRevisionResponse, Revisions.UpdateRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation updates a revision.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revisions.updateRevision({
    dataSetId: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateRevisionResponse
} catch (err) {
  // TODO: Handle 'err' of type Revisions.UpdateRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revisions
  .updateRevision({ dataSetId: "some example string", revisionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRevisionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSetId</code> | <code>string</code> | The unique identifier for a data set. |
| <code>revisionId</code> | <code>string</code> | The unique identifier for a revision. |
| <code>body?</code> | <code>[V1DataSetsRevisionsRequestUpdateRevision](src/models/v1-data-sets-revisions-request-update-revision.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revisions.updateRevision(request)`

- **OnSuccess**: <code>[UpdateRevisionResponse](src/models/update-revision-response.ts)</code>
- **OnError**: throws <code>[Revisions.UpdateRevisionError](src/resources/revisions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revisions.updateRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRevisionResponse, Revisions.UpdateRevisionError&gt;</code>, with `result.value` of type <code>[UpdateRevisionResponse](src/models/update-revision-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists the tags on the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | An Amazon Resource Name (ARN) that uniquely identifies an AWS resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation tags a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | An Amazon Resource Name (ARN) that uniquely identifies an AWS resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation removes one or more tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | An Amazon Resource Name (ARN) that uniquely identifies an AWS resource. |
| <code>tagKeys</code> | <code>string[]</code> | The key tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDataExchangeError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

