# Reference

> Source: [AmazonAthenaClient](src/client.ts)

## CalculationExecution

> Source: [CalculationExecution](src/resources/calculation-execution.ts)

<details>
<summary><code>getCalculationExecution(request: CalculationExecution.GetCalculationExecutionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CalculationExecution.GetCalculationExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a previously submitted calculation execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.calculationExecution.getCalculationExecution({
    xAmzTarget: XAmzTarget.AmazonAthenaGetCalculationExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type CalculationExecution.GetCalculationExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calculationExecution
  .getCalculationExecution({ xAmzTarget: XAmzTarget.AmazonAthenaGetCalculationExecution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calculationExecution.getCalculationExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CalculationExecution.GetCalculationExecutionError](src/resources/calculation-execution.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calculationExecution.getCalculationExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CalculationExecution.GetCalculationExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCalculationExecutions(request: CalculationExecution.ListCalculationExecutionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CalculationExecution.ListCalculationExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.calculationExecution.listCalculationExecutions({
    xAmzTarget: XAmzTargetListCalculationExecutions.AmazonAthenaListCalculationExecutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type CalculationExecution.ListCalculationExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calculationExecution
  .listCalculationExecutions({
    xAmzTarget: XAmzTargetListCalculationExecutions.AmazonAthenaListCalculationExecutions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListCalculationExecutions](src/models/xamz-target-list-calculation-executions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calculationExecution.listCalculationExecutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CalculationExecution.ListCalculationExecutionsError](src/resources/calculation-execution.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calculationExecution.listCalculationExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CalculationExecution.ListCalculationExecutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCalculationExecution(request: CalculationExecution.StartCalculationExecutionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CalculationExecution.StartCalculationExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request. The request syntax requires the StartCalculationExecutionRequest$CodeBlock parameter or the CalculationConfiguration$CodeBlock parameter, but not both. Because CalculationConfiguration$CodeBlock is deprecated, use the StartCalculationExecutionRequest$CodeBlock parameter instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.calculationExecution.startCalculationExecution({
    xAmzTarget: XAmzTargetStartCalculationExecution.AmazonAthenaStartCalculationExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type CalculationExecution.StartCalculationExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calculationExecution
  .startCalculationExecution({
    xAmzTarget: XAmzTargetStartCalculationExecution.AmazonAthenaStartCalculationExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStartCalculationExecution](src/models/xamz-target-start-calculation-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calculationExecution.startCalculationExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CalculationExecution.StartCalculationExecutionError](src/resources/calculation-execution.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calculationExecution.startCalculationExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CalculationExecution.StartCalculationExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopCalculationExecution(request: CalculationExecution.StopCalculationExecutionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CalculationExecution.StopCalculationExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests the cancellation of a calculation. A StopCalculationExecution call on a calculation that is already in a terminal state (for example, STOPPED, FAILED, or COMPLETED) succeeds but has no effect. Cancelling a calculation is done on a best effort basis. If a calculation cannot be cancelled, you can be charged for its completion. If you are concerned about being charged for a calculation that cannot be cancelled, consider terminating the session in which the calculation is running.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.calculationExecution.stopCalculationExecution({
    xAmzTarget: XAmzTargetStopCalculationExecution.AmazonAthenaStopCalculationExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type CalculationExecution.StopCalculationExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calculationExecution
  .stopCalculationExecution({
    xAmzTarget: XAmzTargetStopCalculationExecution.AmazonAthenaStopCalculationExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStopCalculationExecution](src/models/xamz-target-stop-calculation-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calculationExecution.stopCalculationExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CalculationExecution.StopCalculationExecutionError](src/resources/calculation-execution.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calculationExecution.stopCalculationExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CalculationExecution.StopCalculationExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CapacityReservationApi

> Source: [CapacityReservationApi](src/resources/capacity-reservation-api.ts)

<details>
<summary><code>cancelCapacityReservation(request: CapacityReservationApi.CancelCapacityReservationRequest, options?: RequestOptions): ApiPromise&lt;undefined, CapacityReservationApi.CancelCapacityReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityReservationApi.cancelCapacityReservation({
    xAmzTarget: XAmzTargetAmazonAthenaCapacityReservationApi.AmazonAthenaCancelCapacityReservation,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityReservationApi.CancelCapacityReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityReservationApi
  .cancelCapacityReservation({
    xAmzTarget: XAmzTargetAmazonAthenaCapacityReservationApi.AmazonAthenaCancelCapacityReservation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaCapacityReservationApi](src/models/xamz-target-amazon-athena-capacity-reservation-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityReservationApi.cancelCapacityReservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityReservationApi.CancelCapacityReservationError](src/resources/capacity-reservation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityReservationApi.cancelCapacityReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityReservationApi.CancelCapacityReservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCapacityReservation(request: CapacityReservationApi.CreateCapacityReservationRequest, options?: RequestOptions): ApiPromise&lt;undefined, CapacityReservationApi.CreateCapacityReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a capacity reservation with the specified name and number of requested data processing units.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityReservationApi.createCapacityReservation({
    xAmzTarget: XAmzTargetCreateCapacityReservation.AmazonAthenaCreateCapacityReservation,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityReservationApi.CreateCapacityReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityReservationApi
  .createCapacityReservation({
    xAmzTarget: XAmzTargetCreateCapacityReservation.AmazonAthenaCreateCapacityReservation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCapacityReservation](src/models/xamz-target-create-capacity-reservation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityReservationApi.createCapacityReservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityReservationApi.CreateCapacityReservationError](src/resources/capacity-reservation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityReservationApi.createCapacityReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityReservationApi.CreateCapacityReservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCapacityReservation(request: CapacityReservationApi.DeleteCapacityReservationRequest, options?: RequestOptions): ApiPromise&lt;undefined, CapacityReservationApi.DeleteCapacityReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be deleted. A deleted reservation is immediately removed from your account and can no longer be referenced, including by its ARN. A deleted reservation cannot be called by GetCapacityReservation, and deleted reservations do not appear in the output of ListCapacityReservations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityReservationApi.deleteCapacityReservation({
    xAmzTarget: XAmzTargetDeleteCapacityReservation.AmazonAthenaDeleteCapacityReservation,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityReservationApi.DeleteCapacityReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityReservationApi
  .deleteCapacityReservation({
    xAmzTarget: XAmzTargetDeleteCapacityReservation.AmazonAthenaDeleteCapacityReservation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCapacityReservation](src/models/xamz-target-delete-capacity-reservation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityReservationApi.deleteCapacityReservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityReservationApi.DeleteCapacityReservationError](src/resources/capacity-reservation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityReservationApi.deleteCapacityReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityReservationApi.DeleteCapacityReservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCapacityReservation(request: CapacityReservationApi.GetCapacityReservationRequest, options?: RequestOptions): ApiPromise&lt;undefined, CapacityReservationApi.GetCapacityReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the capacity reservation with the specified name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityReservationApi.getCapacityReservation({
    xAmzTarget: XAmzTargetGetCapacityReservation.AmazonAthenaGetCapacityReservation,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityReservationApi.GetCapacityReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityReservationApi
  .getCapacityReservation({ xAmzTarget: XAmzTargetGetCapacityReservation.AmazonAthenaGetCapacityReservation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCapacityReservation](src/models/xamz-target-get-capacity-reservation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityReservationApi.getCapacityReservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityReservationApi.GetCapacityReservationError](src/resources/capacity-reservation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityReservationApi.getCapacityReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityReservationApi.GetCapacityReservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCapacityReservations(request: CapacityReservationApi.ListCapacityReservationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, CapacityReservationApi.ListCapacityReservationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the capacity reservations for the current account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityReservationApi.listCapacityReservations({
    xAmzTarget: XAmzTargetListCapacityReservations.AmazonAthenaListCapacityReservations,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityReservationApi.ListCapacityReservationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityReservationApi
  .listCapacityReservations({
    xAmzTarget: XAmzTargetListCapacityReservations.AmazonAthenaListCapacityReservations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListCapacityReservations](src/models/xamz-target-list-capacity-reservations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityReservationApi.listCapacityReservations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityReservationApi.ListCapacityReservationsError](src/resources/capacity-reservation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityReservationApi.listCapacityReservations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityReservationApi.ListCapacityReservationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCapacityReservation(request: CapacityReservationApi.UpdateCapacityReservationRequest, options?: RequestOptions): ApiPromise&lt;undefined, CapacityReservationApi.UpdateCapacityReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the number of requested data processing units for the capacity reservation with the specified name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityReservationApi.updateCapacityReservation({
    xAmzTarget: XAmzTargetUpdateCapacityReservation.AmazonAthenaUpdateCapacityReservation,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityReservationApi.UpdateCapacityReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityReservationApi
  .updateCapacityReservation({
    xAmzTarget: XAmzTargetUpdateCapacityReservation.AmazonAthenaUpdateCapacityReservation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCapacityReservation](src/models/xamz-target-update-capacity-reservation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityReservationApi.updateCapacityReservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityReservationApi.UpdateCapacityReservationError](src/resources/capacity-reservation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityReservationApi.updateCapacityReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityReservationApi.UpdateCapacityReservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataCatalogs

> Source: [DataCatalogs](src/resources/data-catalogs.ts)

<details>
<summary><code>createDataCatalog(request: DataCatalogs.CreateDataCatalogRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataCatalogs.CreateDataCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates (registers) a data catalog with the specified name and properties. Catalogs created are visible to all users of the same Amazon Web Services account. For a FEDERATED catalog, this API operation creates the following resources. CFN Stack Name with a maximum length of 128 characters and prefix athenafederatedcatalog-CATALOG_NAME_SANITIZED with length 23 characters. Lambda Function Name with a maximum length of 64 characters and prefix athenafederatedcatalog_CATALOG_NAME_SANITIZED with length 23 characters. Glue Connection Name with a maximum length of 255 characters and a prefix athenafederatedcatalog_CATALOG_NAME_SANITIZED with length 23 characters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataCatalogs.createDataCatalog({
    xAmzTarget: XAmzTargetAmazonAthenaDataCatalogsApi.AmazonAthenaCreateDataCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataCatalogs.CreateDataCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataCatalogs
  .createDataCatalog({ xAmzTarget: XAmzTargetAmazonAthenaDataCatalogsApi.AmazonAthenaCreateDataCatalog })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaDataCatalogsApi](src/models/xamz-target-amazon-athena-data-catalogs-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataCatalogs.createDataCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataCatalogs.CreateDataCatalogError](src/resources/data-catalogs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataCatalogs.createDataCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataCatalogs.CreateDataCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataCatalog(request: DataCatalogs.DeleteDataCatalogRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataCatalogs.DeleteDataCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a data catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataCatalogs.deleteDataCatalog({
    xAmzTarget: XAmzTargetDeleteDataCatalog.AmazonAthenaDeleteDataCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataCatalogs.DeleteDataCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataCatalogs
  .deleteDataCatalog({ xAmzTarget: XAmzTargetDeleteDataCatalog.AmazonAthenaDeleteDataCatalog })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDataCatalog](src/models/xamz-target-delete-data-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataCatalogs.deleteDataCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataCatalogs.DeleteDataCatalogError](src/resources/data-catalogs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataCatalogs.deleteDataCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataCatalogs.DeleteDataCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataCatalog(request: DataCatalogs.GetDataCatalogRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataCatalogs.GetDataCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the specified data catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataCatalogs.getDataCatalog({
    xAmzTarget: XAmzTargetGetDataCatalog.AmazonAthenaGetDataCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataCatalogs.GetDataCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataCatalogs
  .getDataCatalog({ xAmzTarget: XAmzTargetGetDataCatalog.AmazonAthenaGetDataCatalog })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDataCatalog](src/models/xamz-target-get-data-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataCatalogs.getDataCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataCatalogs.GetDataCatalogError](src/resources/data-catalogs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataCatalogs.getDataCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataCatalogs.GetDataCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataCatalogs(request: DataCatalogs.ListDataCatalogsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataCatalogs.ListDataCatalogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the data catalogs in the current Amazon Web Services account. In the Athena console, data catalogs are listed as "data sources" on the Data sources page under the Data source name column.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataCatalogs.listDataCatalogs({
    xAmzTarget: XAmzTargetListDataCatalogs.AmazonAthenaListDataCatalogs,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataCatalogs.ListDataCatalogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataCatalogs
  .listDataCatalogs({ xAmzTarget: XAmzTargetListDataCatalogs.AmazonAthenaListDataCatalogs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListDataCatalogs](src/models/xamz-target-list-data-catalogs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataCatalogs.listDataCatalogs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataCatalogs.ListDataCatalogsError](src/resources/data-catalogs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataCatalogs.listDataCatalogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataCatalogs.ListDataCatalogsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataCatalog(request: DataCatalogs.UpdateDataCatalogRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataCatalogs.UpdateDataCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the data catalog that has the specified name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataCatalogs.updateDataCatalog({
    xAmzTarget: XAmzTargetUpdateDataCatalog.AmazonAthenaUpdateDataCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataCatalogs.UpdateDataCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataCatalogs
  .updateDataCatalog({ xAmzTarget: XAmzTargetUpdateDataCatalog.AmazonAthenaUpdateDataCatalog })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDataCatalog](src/models/xamz-target-update-data-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataCatalogs.updateDataCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataCatalogs.UpdateDataCatalogError](src/resources/data-catalogs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataCatalogs.updateDataCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataCatalogs.UpdateDataCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Databases

> Source: [Databases](src/resources/databases.ts)

<details>
<summary><code>getDatabase(request: Databases.GetDatabaseRequest, options?: RequestOptions): ApiPromise&lt;undefined, Databases.GetDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a database object for the specified database and data catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.databases.getDatabase({
    xAmzTarget: XAmzTargetAmazonAthenaDatabasesApi.AmazonAthenaGetDatabase,
  });
} catch (err) {
  // TODO: Handle 'err' of type Databases.GetDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.databases
  .getDatabase({ xAmzTarget: XAmzTargetAmazonAthenaDatabasesApi.AmazonAthenaGetDatabase })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaDatabasesApi](src/models/xamz-target-amazon-athena-databases-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.databases.getDatabase(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Databases.GetDatabaseError](src/resources/databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.databases.getDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Databases.GetDatabaseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatabases(request: Databases.ListDatabasesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Databases.ListDatabasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the databases in the specified data catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.databases.listDatabases({ xAmzTarget: XAmzTargetListDatabases.AmazonAthenaListDatabases });
} catch (err) {
  // TODO: Handle 'err' of type Databases.ListDatabasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.databases
  .listDatabases({ xAmzTarget: XAmzTargetListDatabases.AmazonAthenaListDatabases })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListDatabases](src/models/xamz-target-list-databases.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.databases.listDatabases(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Databases.ListDatabasesError](src/resources/databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.databases.listDatabases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Databases.ListDatabasesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NamedQueries

> Source: [NamedQueries](src/resources/named-queries.ts)

<details>
<summary><code>batchGetNamedQuery(request: NamedQueries.BatchGetNamedQueryRequest, options?: RequestOptions): ApiPromise&lt;undefined, NamedQueries.BatchGetNamedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of a single named query or a list of up to 50 queries, which you provide as an array of query ID strings. Requires you to have access to the workgroup in which the queries were saved. Use ListNamedQueriesInput to get the list of named query IDs in the specified workgroup. If information could not be retrieved for a submitted query ID, information about the query ID submitted is listed under UnprocessedNamedQueryId. Named queries differ from executed queries. Use BatchGetQueryExecutionInput to get details about each unique query execution, and ListQueryExecutionsInput to get a list of query execution IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namedQueries.batchGetNamedQuery({
    xAmzTarget: XAmzTargetAmazonAthenaNamedQueriesApi.AmazonAthenaBatchGetNamedQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type NamedQueries.BatchGetNamedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namedQueries
  .batchGetNamedQuery({ xAmzTarget: XAmzTargetAmazonAthenaNamedQueriesApi.AmazonAthenaBatchGetNamedQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaNamedQueriesApi](src/models/xamz-target-amazon-athena-named-queries-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namedQueries.batchGetNamedQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NamedQueries.BatchGetNamedQueryError](src/resources/named-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namedQueries.batchGetNamedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NamedQueries.BatchGetNamedQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createNamedQuery(request: NamedQueries.CreateNamedQueryRequest, options?: RequestOptions): ApiPromise&lt;undefined, NamedQueries.CreateNamedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a named query in the specified workgroup. Requires that you have access to the workgroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namedQueries.createNamedQuery({
    xAmzTarget: XAmzTargetCreateNamedQuery.AmazonAthenaCreateNamedQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type NamedQueries.CreateNamedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namedQueries
  .createNamedQuery({ xAmzTarget: XAmzTargetCreateNamedQuery.AmazonAthenaCreateNamedQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateNamedQuery](src/models/xamz-target-create-named-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namedQueries.createNamedQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NamedQueries.CreateNamedQueryError](src/resources/named-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namedQueries.createNamedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NamedQueries.CreateNamedQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNamedQuery(request: NamedQueries.DeleteNamedQueryRequest, options?: RequestOptions): ApiPromise&lt;undefined, NamedQueries.DeleteNamedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the named query if you have access to the workgroup in which the query was saved.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namedQueries.deleteNamedQuery({
    xAmzTarget: XAmzTargetDeleteNamedQuery.AmazonAthenaDeleteNamedQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type NamedQueries.DeleteNamedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namedQueries
  .deleteNamedQuery({ xAmzTarget: XAmzTargetDeleteNamedQuery.AmazonAthenaDeleteNamedQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteNamedQuery](src/models/xamz-target-delete-named-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namedQueries.deleteNamedQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NamedQueries.DeleteNamedQueryError](src/resources/named-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namedQueries.deleteNamedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NamedQueries.DeleteNamedQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNamedQuery(request: NamedQueries.GetNamedQueryRequest, options?: RequestOptions): ApiPromise&lt;undefined, NamedQueries.GetNamedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a single query. Requires that you have access to the workgroup in which the query was saved.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namedQueries.getNamedQuery({ xAmzTarget: XAmzTargetGetNamedQuery.AmazonAthenaGetNamedQuery });
} catch (err) {
  // TODO: Handle 'err' of type NamedQueries.GetNamedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namedQueries
  .getNamedQuery({ xAmzTarget: XAmzTargetGetNamedQuery.AmazonAthenaGetNamedQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetNamedQuery](src/models/xamz-target-get-named-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namedQueries.getNamedQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NamedQueries.GetNamedQueryError](src/resources/named-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namedQueries.getNamedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NamedQueries.GetNamedQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNamedQueries(request: NamedQueries.ListNamedQueriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, NamedQueries.ListNamedQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a list of available query IDs only for queries saved in the specified workgroup. Requires that you have access to the specified workgroup. If a workgroup is not specified, lists the saved queries for the primary workgroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namedQueries.listNamedQueries({
    xAmzTarget: XAmzTargetListNamedQueries.AmazonAthenaListNamedQueries,
  });
} catch (err) {
  // TODO: Handle 'err' of type NamedQueries.ListNamedQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namedQueries
  .listNamedQueries({ xAmzTarget: XAmzTargetListNamedQueries.AmazonAthenaListNamedQueries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListNamedQueries](src/models/xamz-target-list-named-queries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namedQueries.listNamedQueries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NamedQueries.ListNamedQueriesError](src/resources/named-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namedQueries.listNamedQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NamedQueries.ListNamedQueriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNamedQuery(request: NamedQueries.UpdateNamedQueryRequest, options?: RequestOptions): ApiPromise&lt;undefined, NamedQueries.UpdateNamedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a NamedQuery object. The database or workgroup cannot be updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namedQueries.updateNamedQuery({
    xAmzTarget: XAmzTargetUpdateNamedQuery.AmazonAthenaUpdateNamedQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type NamedQueries.UpdateNamedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namedQueries
  .updateNamedQuery({ xAmzTarget: XAmzTargetUpdateNamedQuery.AmazonAthenaUpdateNamedQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateNamedQuery](src/models/xamz-target-update-named-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namedQueries.updateNamedQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NamedQueries.UpdateNamedQueryError](src/resources/named-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namedQueries.updateNamedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NamedQueries.UpdateNamedQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Notebook

> Source: [Notebook](src/resources/notebook.ts)

<details>
<summary><code>createNotebook(request: Notebook.CreateNotebookRequest, options?: RequestOptions): ApiPromise&lt;undefined, Notebook.CreateNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an empty ipynb file in the specified Apache Spark enabled workgroup. Throws an error if a file in the workgroup with the same name already exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebook.createNotebook({
    xAmzTarget: XAmzTargetAmazonAthenaNotebookApi.AmazonAthenaCreateNotebook,
  });
} catch (err) {
  // TODO: Handle 'err' of type Notebook.CreateNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebook
  .createNotebook({ xAmzTarget: XAmzTargetAmazonAthenaNotebookApi.AmazonAthenaCreateNotebook })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaNotebookApi](src/models/xamz-target-amazon-athena-notebook-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebook.createNotebook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notebook.CreateNotebookError](src/resources/notebook.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebook.createNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notebook.CreateNotebookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNotebook(request: Notebook.DeleteNotebookRequest, options?: RequestOptions): ApiPromise&lt;undefined, Notebook.DeleteNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified notebook.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebook.deleteNotebook({ xAmzTarget: XAmzTargetDeleteNotebook.AmazonAthenaDeleteNotebook });
} catch (err) {
  // TODO: Handle 'err' of type Notebook.DeleteNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebook
  .deleteNotebook({ xAmzTarget: XAmzTargetDeleteNotebook.AmazonAthenaDeleteNotebook })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteNotebook](src/models/xamz-target-delete-notebook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebook.deleteNotebook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notebook.DeleteNotebookError](src/resources/notebook.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebook.deleteNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notebook.DeleteNotebookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportNotebook(request: Notebook.ExportNotebookRequest, options?: RequestOptions): ApiPromise&lt;undefined, Notebook.ExportNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports the specified notebook and its metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebook.exportNotebook({ xAmzTarget: XAmzTargetExportNotebook.AmazonAthenaExportNotebook });
} catch (err) {
  // TODO: Handle 'err' of type Notebook.ExportNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebook
  .exportNotebook({ xAmzTarget: XAmzTargetExportNotebook.AmazonAthenaExportNotebook })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetExportNotebook](src/models/xamz-target-export-notebook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebook.exportNotebook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notebook.ExportNotebookError](src/resources/notebook.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebook.exportNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notebook.ExportNotebookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importNotebook(request: Notebook.ImportNotebookRequest, options?: RequestOptions): ApiPromise&lt;undefined, Notebook.ImportNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports a single ipynb file to a Spark enabled workgroup. To import the notebook, the request must specify a value for either Payload or NoteBookS3LocationUri. If neither is specified or both are specified, an InvalidRequestException occurs. The maximum file size that can be imported is 10 megabytes. If an ipynb file with the same name already exists in the workgroup, throws an error.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebook.importNotebook({ xAmzTarget: XAmzTargetImportNotebook.AmazonAthenaImportNotebook });
} catch (err) {
  // TODO: Handle 'err' of type Notebook.ImportNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebook
  .importNotebook({ xAmzTarget: XAmzTargetImportNotebook.AmazonAthenaImportNotebook })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetImportNotebook](src/models/xamz-target-import-notebook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebook.importNotebook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notebook.ImportNotebookError](src/resources/notebook.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebook.importNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notebook.ImportNotebookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNotebook(request: Notebook.UpdateNotebookRequest, options?: RequestOptions): ApiPromise&lt;undefined, Notebook.UpdateNotebookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the contents of a Spark notebook.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebook.updateNotebook({ xAmzTarget: XAmzTargetUpdateNotebook.AmazonAthenaUpdateNotebook });
} catch (err) {
  // TODO: Handle 'err' of type Notebook.UpdateNotebookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebook
  .updateNotebook({ xAmzTarget: XAmzTargetUpdateNotebook.AmazonAthenaUpdateNotebook })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateNotebook](src/models/xamz-target-update-notebook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebook.updateNotebook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notebook.UpdateNotebookError](src/resources/notebook.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebook.updateNotebook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notebook.UpdateNotebookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NotebookMetadataApi

> Source: [NotebookMetadataApi](src/resources/notebook-metadata-api.ts)

<details>
<summary><code>getNotebookMetadata(request: NotebookMetadataApi.GetNotebookMetadataRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotebookMetadataApi.GetNotebookMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves notebook metadata for the specified notebook ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebookMetadataApi.getNotebookMetadata({
    xAmzTarget: XAmzTargetAmazonAthenaNotebookMetadataApi.AmazonAthenaGetNotebookMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotebookMetadataApi.GetNotebookMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookMetadataApi
  .getNotebookMetadata({
    xAmzTarget: XAmzTargetAmazonAthenaNotebookMetadataApi.AmazonAthenaGetNotebookMetadata,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaNotebookMetadataApi](src/models/xamz-target-amazon-athena-notebook-metadata-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookMetadataApi.getNotebookMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotebookMetadataApi.GetNotebookMetadataError](src/resources/notebook-metadata-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookMetadataApi.getNotebookMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotebookMetadataApi.GetNotebookMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNotebookMetadata(request: NotebookMetadataApi.ListNotebookMetadataRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotebookMetadataApi.ListNotebookMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the notebook files for the specified workgroup in paginated format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebookMetadataApi.listNotebookMetadata({
    xAmzTarget: XAmzTargetListNotebookMetadata.AmazonAthenaListNotebookMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotebookMetadataApi.ListNotebookMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookMetadataApi
  .listNotebookMetadata({ xAmzTarget: XAmzTargetListNotebookMetadata.AmazonAthenaListNotebookMetadata })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListNotebookMetadata](src/models/xamz-target-list-notebook-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookMetadataApi.listNotebookMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotebookMetadataApi.ListNotebookMetadataError](src/resources/notebook-metadata-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookMetadataApi.listNotebookMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotebookMetadataApi.ListNotebookMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNotebookMetadata(request: NotebookMetadataApi.UpdateNotebookMetadataRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotebookMetadataApi.UpdateNotebookMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the metadata for a notebook.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebookMetadataApi.updateNotebookMetadata({
    xAmzTarget: XAmzTargetUpdateNotebookMetadata.AmazonAthenaUpdateNotebookMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotebookMetadataApi.UpdateNotebookMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookMetadataApi
  .updateNotebookMetadata({ xAmzTarget: XAmzTargetUpdateNotebookMetadata.AmazonAthenaUpdateNotebookMetadata })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateNotebookMetadata](src/models/xamz-target-update-notebook-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookMetadataApi.updateNotebookMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotebookMetadataApi.UpdateNotebookMetadataError](src/resources/notebook-metadata-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookMetadataApi.updateNotebookMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotebookMetadataApi.UpdateNotebookMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createPresignedNotebookUrl(request: Operations.CreatePresignedNotebookUrlRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreatePresignedNotebookUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, CreatePresignedNotebookUrl must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see Grant programmatic access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createPresignedNotebookUrl({
    xAmzTarget: XAmzTargetCreatePresignedNotebookUrl.AmazonAthenaCreatePresignedNotebookUrl,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePresignedNotebookUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createPresignedNotebookUrl({
    xAmzTarget: XAmzTargetCreatePresignedNotebookUrl.AmazonAthenaCreatePresignedNotebookUrl,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePresignedNotebookUrl](src/models/xamz-target-create-presigned-notebook-url.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPresignedNotebookUrl(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreatePresignedNotebookUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPresignedNotebookUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreatePresignedNotebookUrlError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCalculationExecutionCode(request: Operations.GetCalculationExecutionCodeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCalculationExecutionCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the unencrypted code that was executed for the calculation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCalculationExecutionCode({
    xAmzTarget: XAmzTargetGetCalculationExecutionCode.AmazonAthenaGetCalculationExecutionCode,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCalculationExecutionCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCalculationExecutionCode({
    xAmzTarget: XAmzTargetGetCalculationExecutionCode.AmazonAthenaGetCalculationExecutionCode,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCalculationExecutionCode](src/models/xamz-target-get-calculation-execution-code.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCalculationExecutionCode(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCalculationExecutionCodeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCalculationExecutionCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCalculationExecutionCodeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCalculationExecutionStatus(request: Operations.GetCalculationExecutionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCalculationExecutionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the status of a current calculation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCalculationExecutionStatus({
    xAmzTarget: XAmzTargetGetCalculationExecutionStatus.AmazonAthenaGetCalculationExecutionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCalculationExecutionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCalculationExecutionStatus({
    xAmzTarget: XAmzTargetGetCalculationExecutionStatus.AmazonAthenaGetCalculationExecutionStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCalculationExecutionStatus](src/models/xamz-target-get-calculation-execution-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCalculationExecutionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCalculationExecutionStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCalculationExecutionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCalculationExecutionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCapacityAssignmentConfiguration(request: Operations.GetCapacityAssignmentConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCapacityAssignmentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the capacity assignment configuration for a capacity reservation, if one exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCapacityAssignmentConfiguration({
    xAmzTarget: XAmzTargetGetCapacityAssignmentConfiguration.AmazonAthenaGetCapacityAssignmentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCapacityAssignmentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCapacityAssignmentConfiguration({
    xAmzTarget: XAmzTargetGetCapacityAssignmentConfiguration.AmazonAthenaGetCapacityAssignmentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCapacityAssignmentConfiguration](src/models/xamz-target-get-capacity-assignment-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCapacityAssignmentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCapacityAssignmentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCapacityAssignmentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCapacityAssignmentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryResults(request: Operations.GetQueryResultsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetQueryResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Streams the results of a single query execution specified by QueryExecutionId from the Athena query results location in Amazon S3. For more information, see Working with query results, recent queries, and output files in the Amazon Athena User Guide. This request does not execute the query but returns results. Use StartQueryExecution to run a query. To stream query results successfully, the IAM principal with permission to call GetQueryResults also must have permissions to the Amazon S3 GetObject action for the Athena query results location. IAM principals with permission to the Amazon S3 GetObject action for the query results location are able to retrieve query results from Amazon S3 even if permission to the GetQueryResults action is denied. To restrict user or role access, ensure that Amazon S3 permissions to the Athena query location are denied.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getQueryResults({
    xAmzTarget: XAmzTargetGetQueryResults.AmazonAthenaGetQueryResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetQueryResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getQueryResults({ xAmzTarget: XAmzTargetGetQueryResults.AmazonAthenaGetQueryResults })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetQueryResults](src/models/xamz-target-get-query-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getQueryResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetQueryResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getQueryResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetQueryResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryRuntimeStatistics(request: Operations.GetQueryRuntimeStatisticsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetQueryRuntimeStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Statistics from the Timeline section of the response object are available as soon as QueryExecutionStatus$State is in a SUCCEEDED or FAILED state. The remaining non-timeline statistics in the response (like stage-level input and output row count and data size) are updated asynchronously and may not be available immediately after a query completes or, in some cases, may not be returned. The non-timeline statistics are also not included when a query has row-level filters defined in Lake Formation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getQueryRuntimeStatistics({
    xAmzTarget: XAmzTargetGetQueryRuntimeStatistics.AmazonAthenaGetQueryRuntimeStatistics,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetQueryRuntimeStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getQueryRuntimeStatistics({
    xAmzTarget: XAmzTargetGetQueryRuntimeStatistics.AmazonAthenaGetQueryRuntimeStatistics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetQueryRuntimeStatistics](src/models/xamz-target-get-query-runtime-statistics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getQueryRuntimeStatistics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetQueryRuntimeStatisticsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getQueryRuntimeStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetQueryRuntimeStatisticsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceDashboard(request: Operations.GetResourceDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetResourceDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Live UI/Persistence UI for a session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getResourceDashboard({
    xAmzTarget: XAmzTargetGetResourceDashboard.AmazonAthenaGetResourceDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetResourceDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getResourceDashboard({ xAmzTarget: XAmzTargetGetResourceDashboard.AmazonAthenaGetResourceDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourceDashboard](src/models/xamz-target-get-resource-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getResourceDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetResourceDashboardError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getResourceDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetResourceDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionEndpoint(request: Operations.GetSessionEndpointRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSessionEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a connection endpoint and authentication token for a given session Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSessionEndpoint({
    xAmzTarget: XAmzTargetGetSessionEndpoint.AmazonAthenaGetSessionEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSessionEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSessionEndpoint({ xAmzTarget: XAmzTargetGetSessionEndpoint.AmazonAthenaGetSessionEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSessionEndpoint](src/models/xamz-target-get-session-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSessionEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSessionEndpointError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSessionEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSessionEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionStatus(request: Operations.GetSessionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSessionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the current status of a session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSessionStatus({
    xAmzTarget: XAmzTargetGetSessionStatus.AmazonAthenaGetSessionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSessionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSessionStatus({ xAmzTarget: XAmzTargetGetSessionStatus.AmazonAthenaGetSessionStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSessionStatus](src/models/xamz-target-get-session-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSessionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSessionStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSessionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSessionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationDpuSizes(request: Operations.ListApplicationDpuSizesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListApplicationDpuSizesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the supported DPU sizes for the supported application runtimes (for example, Athena notebook version 1).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listApplicationDpuSizes({
    xAmzTarget: XAmzTargetListApplicationDpuSizes.AmazonAthenaListApplicationDpuSizes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListApplicationDpuSizesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listApplicationDpuSizes({
    xAmzTarget: XAmzTargetListApplicationDpuSizes.AmazonAthenaListApplicationDpuSizes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplicationDpuSizes](src/models/xamz-target-list-application-dpu-sizes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listApplicationDpuSizes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListApplicationDpuSizesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listApplicationDpuSizes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListApplicationDpuSizesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEngineVersions(request: Operations.ListEngineVersionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEngineVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of engine versions that are available to choose from, including the Auto option.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEngineVersions({
    xAmzTarget: XAmzTargetListEngineVersions.AmazonAthenaListEngineVersions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEngineVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEngineVersions({ xAmzTarget: XAmzTargetListEngineVersions.AmazonAthenaListEngineVersions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListEngineVersions](src/models/xamz-target-list-engine-versions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEngineVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEngineVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEngineVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEngineVersionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExecutors(request: Operations.ListExecutorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListExecutorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listExecutors({ xAmzTarget: XAmzTargetListExecutors.AmazonAthenaListExecutors });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListExecutorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listExecutors({ xAmzTarget: XAmzTargetListExecutors.AmazonAthenaListExecutors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListExecutors](src/models/xamz-target-list-executors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listExecutors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListExecutorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listExecutors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListExecutorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNotebookSessions(request: Operations.ListNotebookSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListNotebookSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists, in descending order, the sessions that have been created in a notebook that are in an active state like CREATING, CREATED, IDLE or BUSY. Newer sessions are listed first; older sessions are listed later.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listNotebookSessions({
    xAmzTarget: XAmzTargetListNotebookSessions.AmazonAthenaListNotebookSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListNotebookSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listNotebookSessions({ xAmzTarget: XAmzTargetListNotebookSessions.AmazonAthenaListNotebookSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListNotebookSessions](src/models/xamz-target-list-notebook-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listNotebookSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListNotebookSessionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listNotebookSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListNotebookSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSystemTableStatuses(request: Operations.ListSystemTableStatusesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListSystemTableStatusesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the system tables that the account-level configuration activates, along with whether each is currently enabled. Because system tables are enabled at the account level, every entry reflects the same account-wide state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listSystemTableStatuses({
    xAmzTarget: XAmzTargetListSystemTableStatuses.AmazonAthenaListSystemTableStatuses,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSystemTableStatusesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listSystemTableStatuses({
    xAmzTarget: XAmzTargetListSystemTableStatuses.AmazonAthenaListSystemTableStatuses,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListSystemTableStatuses](src/models/xamz-target-list-system-table-statuses.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSystemTableStatuses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListSystemTableStatusesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSystemTableStatuses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListSystemTableStatusesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCapacityAssignmentConfiguration(request: Operations.PutCapacityAssignmentConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutCapacityAssignmentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putCapacityAssignmentConfiguration({
    xAmzTarget: XAmzTargetPutCapacityAssignmentConfiguration.AmazonAthenaPutCapacityAssignmentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutCapacityAssignmentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putCapacityAssignmentConfiguration({
    xAmzTarget: XAmzTargetPutCapacityAssignmentConfiguration.AmazonAthenaPutCapacityAssignmentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetPutCapacityAssignmentConfiguration](src/models/xamz-target-put-capacity-assignment-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putCapacityAssignmentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutCapacityAssignmentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putCapacityAssignmentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutCapacityAssignmentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an Athena resource. A tag is a label that you assign to a resource. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena workgroups, data catalogs, or capacity reservations by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see Tagging Best Practices. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.AmazonAthenaTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AmazonAthenaTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateSession(request: Operations.TerminateSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TerminateSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Terminates an active session. A TerminateSession call on a session that is already inactive (for example, in a FAILED, TERMINATED or TERMINATING state) succeeds but has no effect. Calculations running in the session when TerminateSession is called are forcefully stopped, but may display as FAILED instead of STOPPED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.terminateSession({
    xAmzTarget: XAmzTargetAmazonAthenaOperationsApi.AmazonAthenaTerminateSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TerminateSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .terminateSession({ xAmzTarget: XAmzTargetAmazonAthenaOperationsApi.AmazonAthenaTerminateSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaOperationsApi](src/models/xamz-target-amazon-athena-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.terminateSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TerminateSessionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.terminateSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TerminateSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from an Athena resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({ xAmzTarget: XAmzTargetUntagResource.AmazonAthenaUntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AmazonAthenaUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PreparedStatements

> Source: [PreparedStatements](src/resources/prepared-statements.ts)

<details>
<summary><code>batchGetPreparedStatement(request: PreparedStatements.BatchGetPreparedStatementRequest, options?: RequestOptions): ApiPromise&lt;undefined, PreparedStatements.BatchGetPreparedStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of a single prepared statement or a list of up to 256 prepared statements for the array of prepared statement names that you provide. Requires you to have access to the workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved for the name specified, the statement is listed in UnprocessedPreparedStatementNames.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.preparedStatements.batchGetPreparedStatement({
    xAmzTarget: XAmzTargetAmazonAthenaPreparedStatementsApi.AmazonAthenaBatchGetPreparedStatement,
  });
} catch (err) {
  // TODO: Handle 'err' of type PreparedStatements.BatchGetPreparedStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.preparedStatements
  .batchGetPreparedStatement({
    xAmzTarget: XAmzTargetAmazonAthenaPreparedStatementsApi.AmazonAthenaBatchGetPreparedStatement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaPreparedStatementsApi](src/models/xamz-target-amazon-athena-prepared-statements-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.preparedStatements.batchGetPreparedStatement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PreparedStatements.BatchGetPreparedStatementError](src/resources/prepared-statements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.preparedStatements.batchGetPreparedStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PreparedStatements.BatchGetPreparedStatementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPreparedStatement(request: PreparedStatements.CreatePreparedStatementRequest, options?: RequestOptions): ApiPromise&lt;undefined, PreparedStatements.CreatePreparedStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a prepared statement for use with SQL queries in Athena.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.preparedStatements.createPreparedStatement({
    xAmzTarget: XAmzTargetCreatePreparedStatement.AmazonAthenaCreatePreparedStatement,
  });
} catch (err) {
  // TODO: Handle 'err' of type PreparedStatements.CreatePreparedStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.preparedStatements
  .createPreparedStatement({
    xAmzTarget: XAmzTargetCreatePreparedStatement.AmazonAthenaCreatePreparedStatement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePreparedStatement](src/models/xamz-target-create-prepared-statement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.preparedStatements.createPreparedStatement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PreparedStatements.CreatePreparedStatementError](src/resources/prepared-statements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.preparedStatements.createPreparedStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PreparedStatements.CreatePreparedStatementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePreparedStatement(request: PreparedStatements.DeletePreparedStatementRequest, options?: RequestOptions): ApiPromise&lt;undefined, PreparedStatements.DeletePreparedStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the prepared statement with the specified name from the specified workgroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.preparedStatements.deletePreparedStatement({
    xAmzTarget: XAmzTargetDeletePreparedStatement.AmazonAthenaDeletePreparedStatement,
  });
} catch (err) {
  // TODO: Handle 'err' of type PreparedStatements.DeletePreparedStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.preparedStatements
  .deletePreparedStatement({
    xAmzTarget: XAmzTargetDeletePreparedStatement.AmazonAthenaDeletePreparedStatement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePreparedStatement](src/models/xamz-target-delete-prepared-statement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.preparedStatements.deletePreparedStatement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PreparedStatements.DeletePreparedStatementError](src/resources/prepared-statements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.preparedStatements.deletePreparedStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PreparedStatements.DeletePreparedStatementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPreparedStatement(request: PreparedStatements.GetPreparedStatementRequest, options?: RequestOptions): ApiPromise&lt;undefined, PreparedStatements.GetPreparedStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the prepared statement with the specified name from the specified workgroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.preparedStatements.getPreparedStatement({
    xAmzTarget: XAmzTargetGetPreparedStatement.AmazonAthenaGetPreparedStatement,
  });
} catch (err) {
  // TODO: Handle 'err' of type PreparedStatements.GetPreparedStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.preparedStatements
  .getPreparedStatement({ xAmzTarget: XAmzTargetGetPreparedStatement.AmazonAthenaGetPreparedStatement })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPreparedStatement](src/models/xamz-target-get-prepared-statement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.preparedStatements.getPreparedStatement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PreparedStatements.GetPreparedStatementError](src/resources/prepared-statements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.preparedStatements.getPreparedStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PreparedStatements.GetPreparedStatementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPreparedStatements(request: PreparedStatements.ListPreparedStatementsRequest, options?: RequestOptions): ApiPromise&lt;undefined, PreparedStatements.ListPreparedStatementsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the prepared statements in the specified workgroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.preparedStatements.listPreparedStatements({
    xAmzTarget: XAmzTargetListPreparedStatements.AmazonAthenaListPreparedStatements,
  });
} catch (err) {
  // TODO: Handle 'err' of type PreparedStatements.ListPreparedStatementsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.preparedStatements
  .listPreparedStatements({ xAmzTarget: XAmzTargetListPreparedStatements.AmazonAthenaListPreparedStatements })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListPreparedStatements](src/models/xamz-target-list-prepared-statements.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.preparedStatements.listPreparedStatements(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PreparedStatements.ListPreparedStatementsError](src/resources/prepared-statements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.preparedStatements.listPreparedStatements(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PreparedStatements.ListPreparedStatementsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePreparedStatement(request: PreparedStatements.UpdatePreparedStatementRequest, options?: RequestOptions): ApiPromise&lt;undefined, PreparedStatements.UpdatePreparedStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a prepared statement.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.preparedStatements.updatePreparedStatement({
    xAmzTarget: XAmzTargetUpdatePreparedStatement.AmazonAthenaUpdatePreparedStatement,
  });
} catch (err) {
  // TODO: Handle 'err' of type PreparedStatements.UpdatePreparedStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.preparedStatements
  .updatePreparedStatement({
    xAmzTarget: XAmzTargetUpdatePreparedStatement.AmazonAthenaUpdatePreparedStatement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePreparedStatement](src/models/xamz-target-update-prepared-statement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.preparedStatements.updatePreparedStatement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PreparedStatements.UpdatePreparedStatementError](src/resources/prepared-statements.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.preparedStatements.updatePreparedStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PreparedStatements.UpdatePreparedStatementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QueryExecutions

> Source: [QueryExecutions](src/resources/query-executions.ts)

<details>
<summary><code>batchGetQueryExecution(request: QueryExecutions.BatchGetQueryExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, QueryExecutions.BatchGetQueryExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of a single query execution or a list of up to 50 query executions, which you provide as an array of query execution ID strings. Requires you to have access to the workgroup in which the queries ran. To get a list of query execution IDs, use ListQueryExecutionsInput$WorkGroup. Query executions differ from named (saved) queries. Use BatchGetNamedQueryInput to get details about named queries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryExecutions.batchGetQueryExecution({
    xAmzTarget: XAmzTargetAmazonAthenaQueryExecutionsApi.AmazonAthenaBatchGetQueryExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryExecutions.BatchGetQueryExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryExecutions
  .batchGetQueryExecution({
    xAmzTarget: XAmzTargetAmazonAthenaQueryExecutionsApi.AmazonAthenaBatchGetQueryExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaQueryExecutionsApi](src/models/xamz-target-amazon-athena-query-executions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryExecutions.batchGetQueryExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryExecutions.BatchGetQueryExecutionError](src/resources/query-executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryExecutions.batchGetQueryExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryExecutions.BatchGetQueryExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryExecution(request: QueryExecutions.GetQueryExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, QueryExecutions.GetQueryExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryExecutions.getQueryExecution({
    xAmzTarget: XAmzTargetGetQueryExecution.AmazonAthenaGetQueryExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryExecutions.GetQueryExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryExecutions
  .getQueryExecution({ xAmzTarget: XAmzTargetGetQueryExecution.AmazonAthenaGetQueryExecution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetQueryExecution](src/models/xamz-target-get-query-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryExecutions.getQueryExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryExecutions.GetQueryExecutionError](src/resources/query-executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryExecutions.getQueryExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryExecutions.GetQueryExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryResults2(request: QueryExecutions.GetQueryResults2Request, options?: RequestOptions): ApiPromise&lt;undefined, QueryExecutions.GetQueryResults2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Streams the results of a single query execution specified by QueryExecutionId from the Athena query results location in Amazon S3. For more information, see Working with query results, recent queries, and output files in the Amazon Athena User Guide. This request does not execute the query but returns results. Use StartQueryExecution to run a query. To stream query results successfully, the IAM principal with permission to call GetQueryResults also must have permissions to the Amazon S3 GetObject action for the Athena query results location. IAM principals with permission to the Amazon S3 GetObject action for the query results location are able to retrieve query results from Amazon S3 even if permission to the GetQueryResults action is denied. To restrict user or role access, ensure that Amazon S3 permissions to the Athena query location are denied.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryExecutions.getQueryResults2({
    xAmzTarget: XAmzTargetGetQueryResults.AmazonAthenaGetQueryResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryExecutions.GetQueryResults2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryExecutions
  .getQueryResults2({ xAmzTarget: XAmzTargetGetQueryResults.AmazonAthenaGetQueryResults })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetQueryResults](src/models/xamz-target-get-query-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryExecutions.getQueryResults2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryExecutions.GetQueryResults2Error](src/resources/query-executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryExecutions.getQueryResults2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryExecutions.GetQueryResults2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryRuntimeStatistics2(request: QueryExecutions.GetQueryRuntimeStatistics2Request, options?: RequestOptions): ApiPromise&lt;undefined, QueryExecutions.GetQueryRuntimeStatistics2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Statistics from the Timeline section of the response object are available as soon as QueryExecutionStatus$State is in a SUCCEEDED or FAILED state. The remaining non-timeline statistics in the response (like stage-level input and output row count and data size) are updated asynchronously and may not be available immediately after a query completes or, in some cases, may not be returned. The non-timeline statistics are also not included when a query has row-level filters defined in Lake Formation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryExecutions.getQueryRuntimeStatistics2({
    xAmzTarget: XAmzTargetGetQueryRuntimeStatistics.AmazonAthenaGetQueryRuntimeStatistics,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryExecutions.GetQueryRuntimeStatistics2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryExecutions
  .getQueryRuntimeStatistics2({
    xAmzTarget: XAmzTargetGetQueryRuntimeStatistics.AmazonAthenaGetQueryRuntimeStatistics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetQueryRuntimeStatistics](src/models/xamz-target-get-query-runtime-statistics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryExecutions.getQueryRuntimeStatistics2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryExecutions.GetQueryRuntimeStatistics2Error](src/resources/query-executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryExecutions.getQueryRuntimeStatistics2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryExecutions.GetQueryRuntimeStatistics2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueryExecutions(request: QueryExecutions.ListQueryExecutionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, QueryExecutions.ListQueryExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a list of available query execution IDs for the queries in the specified workgroup. Athena keeps a query history for 45 days. If a workgroup is not specified, returns a list of query execution IDs for the primary workgroup. Requires you to have access to the workgroup in which the queries ran.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryExecutions.listQueryExecutions({
    xAmzTarget: XAmzTargetListQueryExecutions.AmazonAthenaListQueryExecutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryExecutions.ListQueryExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryExecutions
  .listQueryExecutions({ xAmzTarget: XAmzTargetListQueryExecutions.AmazonAthenaListQueryExecutions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListQueryExecutions](src/models/xamz-target-list-query-executions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryExecutions.listQueryExecutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryExecutions.ListQueryExecutionsError](src/resources/query-executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryExecutions.listQueryExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryExecutions.ListQueryExecutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startQueryExecution(request: QueryExecutions.StartQueryExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, QueryExecutions.StartQueryExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs the SQL query statements contained in the Query. Requires you to have access to the workgroup in which the query ran. Running queries against an external catalog requires GetDataCatalog permission to the catalog. For code samples using the Amazon Web Services SDK for Java, see Examples and Code Samples in the Amazon Athena User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryExecutions.startQueryExecution({
    xAmzTarget: XAmzTargetStartQueryExecution.AmazonAthenaStartQueryExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryExecutions.StartQueryExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryExecutions
  .startQueryExecution({ xAmzTarget: XAmzTargetStartQueryExecution.AmazonAthenaStartQueryExecution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStartQueryExecution](src/models/xamz-target-start-query-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryExecutions.startQueryExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryExecutions.StartQueryExecutionError](src/resources/query-executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryExecutions.startQueryExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryExecutions.StartQueryExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopQueryExecution(request: QueryExecutions.StopQueryExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, QueryExecutions.StopQueryExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a query execution. Requires you to have access to the workgroup in which the query ran.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryExecutions.stopQueryExecution({
    xAmzTarget: XAmzTargetStopQueryExecution.AmazonAthenaStopQueryExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryExecutions.StopQueryExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryExecutions
  .stopQueryExecution({ xAmzTarget: XAmzTargetStopQueryExecution.AmazonAthenaStopQueryExecution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStopQueryExecution](src/models/xamz-target-stop-query-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryExecutions.stopQueryExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryExecutions.StopQueryExecutionError](src/resources/query-executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryExecutions.stopQueryExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryExecutions.StopQueryExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Session

> Source: [Session](src/resources/session.ts)

<details>
<summary><code>getSession(request: Session.GetSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Session.GetSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the full details of a previously created session, including the session status and configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.session.getSession({ xAmzTarget: XAmzTargetAmazonAthenaSessionApi.AmazonAthenaGetSession });
} catch (err) {
  // TODO: Handle 'err' of type Session.GetSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.session
  .getSession({ xAmzTarget: XAmzTargetAmazonAthenaSessionApi.AmazonAthenaGetSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaSessionApi](src/models/xamz-target-amazon-athena-session-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.session.getSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Session.GetSessionError](src/resources/session.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.session.getSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Session.GetSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSessions(request: Session.ListSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Session.ListSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the sessions in a workgroup that are in an active state like CREATING, CREATED, IDLE, or BUSY. Newer sessions are listed first; older sessions are listed later.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.session.listSessions({ xAmzTarget: XAmzTargetListSessions.AmazonAthenaListSessions });
} catch (err) {
  // TODO: Handle 'err' of type Session.ListSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.session
  .listSessions({ xAmzTarget: XAmzTargetListSessions.AmazonAthenaListSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListSessions](src/models/xamz-target-list-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.session.listSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Session.ListSessionsError](src/resources/session.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.session.listSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Session.ListSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startSession(request: Session.StartSessionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Session.StartSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a session for running calculations within a workgroup. The session is ready when it reaches an IDLE state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.session.startSession({ xAmzTarget: XAmzTargetStartSession.AmazonAthenaStartSession });
} catch (err) {
  // TODO: Handle 'err' of type Session.StartSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.session
  .startSession({ xAmzTarget: XAmzTargetStartSession.AmazonAthenaStartSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetStartSession](src/models/xamz-target-start-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.session.startSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Session.StartSessionError](src/resources/session.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.session.startSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Session.StartSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SystemTableConfiguration

> Source: [SystemTableConfiguration](src/resources/system-table-configuration.ts)

<details>
<summary><code>createSystemTableConfiguration(request: SystemTableConfiguration.CreateSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SystemTableConfiguration.CreateSystemTableConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables system tables for the current account. System tables are enabled or disabled for the entire account: creating this configuration enables them. If a configuration already exists, use UpdateSystemTableConfiguration to update it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.systemTableConfiguration.createSystemTableConfiguration({
    xAmzTarget: XAmzTargetAmazonAthenaSystemTableConfigurationApi.AmazonAthenaCreateSystemTableConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SystemTableConfiguration.CreateSystemTableConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.systemTableConfiguration
  .createSystemTableConfiguration({
    xAmzTarget: XAmzTargetAmazonAthenaSystemTableConfigurationApi.AmazonAthenaCreateSystemTableConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaSystemTableConfigurationApi](src/models/xamz-target-amazon-athena-system-table-configuration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.systemTableConfiguration.createSystemTableConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SystemTableConfiguration.CreateSystemTableConfigurationError](src/resources/system-table-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.systemTableConfiguration.createSystemTableConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SystemTableConfiguration.CreateSystemTableConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSystemTableConfiguration(request: SystemTableConfiguration.DeleteSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SystemTableConfiguration.DeleteSystemTableConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables system tables for the current account by deleting the account-level configuration. If the configuration doesn't exist, the operation succeeds without making any changes. The system table and previously published data are left intact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.systemTableConfiguration.deleteSystemTableConfiguration({
    xAmzTarget: XAmzTargetDeleteSystemTableConfiguration.AmazonAthenaDeleteSystemTableConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SystemTableConfiguration.DeleteSystemTableConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.systemTableConfiguration
  .deleteSystemTableConfiguration({
    xAmzTarget: XAmzTargetDeleteSystemTableConfiguration.AmazonAthenaDeleteSystemTableConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSystemTableConfiguration](src/models/xamz-target-delete-system-table-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.systemTableConfiguration.deleteSystemTableConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SystemTableConfiguration.DeleteSystemTableConfigurationError](src/resources/system-table-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.systemTableConfiguration.deleteSystemTableConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SystemTableConfiguration.DeleteSystemTableConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSystemTableConfiguration(request: SystemTableConfiguration.GetSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SystemTableConfiguration.GetSystemTableConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the account-level system tables configuration. Fails with a ResourceNotFoundException if system tables are not enabled for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.systemTableConfiguration.getSystemTableConfiguration({
    xAmzTarget: XAmzTargetGetSystemTableConfiguration.AmazonAthenaGetSystemTableConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SystemTableConfiguration.GetSystemTableConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.systemTableConfiguration
  .getSystemTableConfiguration({
    xAmzTarget: XAmzTargetGetSystemTableConfiguration.AmazonAthenaGetSystemTableConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSystemTableConfiguration](src/models/xamz-target-get-system-table-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.systemTableConfiguration.getSystemTableConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SystemTableConfiguration.GetSystemTableConfigurationError](src/resources/system-table-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.systemTableConfiguration.getSystemTableConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SystemTableConfiguration.GetSystemTableConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSystemTableConfiguration(request: SystemTableConfiguration.UpdateSystemTableConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SystemTableConfiguration.UpdateSystemTableConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the account-level system tables configuration. If no configuration exists, use CreateSystemTableConfiguration to create one. Fields that you omit retain their current values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.systemTableConfiguration.updateSystemTableConfiguration({
    xAmzTarget: XAmzTargetUpdateSystemTableConfiguration.AmazonAthenaUpdateSystemTableConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SystemTableConfiguration.UpdateSystemTableConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.systemTableConfiguration
  .updateSystemTableConfiguration({
    xAmzTarget: XAmzTargetUpdateSystemTableConfiguration.AmazonAthenaUpdateSystemTableConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSystemTableConfiguration](src/models/xamz-target-update-system-table-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.systemTableConfiguration.updateSystemTableConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SystemTableConfiguration.UpdateSystemTableConfigurationError](src/resources/system-table-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.systemTableConfiguration.updateSystemTableConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SystemTableConfiguration.UpdateSystemTableConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TableMetadataApi

> Source: [TableMetadataApi](src/resources/table-metadata-api.ts)

<details>
<summary><code>getTableMetadata(request: TableMetadataApi.GetTableMetadataRequest, options?: RequestOptions): ApiPromise&lt;undefined, TableMetadataApi.GetTableMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns table metadata for the specified catalog, database, and table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tableMetadataApi.getTableMetadata({
    xAmzTarget: XAmzTargetAmazonAthenaTableMetadataApi.AmazonAthenaGetTableMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type TableMetadataApi.GetTableMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tableMetadataApi
  .getTableMetadata({ xAmzTarget: XAmzTargetAmazonAthenaTableMetadataApi.AmazonAthenaGetTableMetadata })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaTableMetadataApi](src/models/xamz-target-amazon-athena-table-metadata-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tableMetadataApi.getTableMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TableMetadataApi.GetTableMetadataError](src/resources/table-metadata-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tableMetadataApi.getTableMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TableMetadataApi.GetTableMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTableMetadata(request: TableMetadataApi.ListTableMetadataRequest, options?: RequestOptions): ApiPromise&lt;undefined, TableMetadataApi.ListTableMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the metadata for the tables in the specified data catalog database.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tableMetadataApi.listTableMetadata({
    xAmzTarget: XAmzTargetListTableMetadata.AmazonAthenaListTableMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type TableMetadataApi.ListTableMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tableMetadataApi
  .listTableMetadata({ xAmzTarget: XAmzTargetListTableMetadata.AmazonAthenaListTableMetadata })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTableMetadata](src/models/xamz-target-list-table-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tableMetadataApi.listTableMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TableMetadataApi.ListTableMetadataError](src/resources/table-metadata-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tableMetadataApi.listTableMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TableMetadataApi.ListTableMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags associated with an Athena resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsForResource({
    xAmzTarget: XAmzTargetAmazonAthenaTagsApi.AmazonAthenaListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResource({ xAmzTarget: XAmzTargetAmazonAthenaTagsApi.AmazonAthenaListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaTagsApi](src/models/xamz-target-amazon-athena-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource2(request: Tags.TagResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tags.TagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an Athena resource. A tag is a label that you assign to a resource. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena workgroups, data catalogs, or capacity reservations by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see Tagging Best Practices. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.tagResource2({ xAmzTarget: XAmzTargetTagResource.AmazonAthenaTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .tagResource2({ xAmzTarget: XAmzTargetTagResource.AmazonAthenaTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.TagResource2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.TagResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource2(request: Tags.UntagResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tags.UntagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from an Athena resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.untagResource2({ xAmzTarget: XAmzTargetUntagResource.AmazonAthenaUntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource2({ xAmzTarget: XAmzTargetUntagResource.AmazonAthenaUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.UntagResource2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.UntagResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WorkGroups

> Source: [WorkGroups](src/resources/work-groups.ts)

<details>
<summary><code>createWorkGroup(request: WorkGroups.CreateWorkGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, WorkGroups.CreateWorkGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled workgroup or an Athena SQL workgroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workGroups.createWorkGroup({
    xAmzTarget: XAmzTargetAmazonAthenaWorkGroupsApi.AmazonAthenaCreateWorkGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkGroups.CreateWorkGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workGroups
  .createWorkGroup({ xAmzTarget: XAmzTargetAmazonAthenaWorkGroupsApi.AmazonAthenaCreateWorkGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonAthenaWorkGroupsApi](src/models/xamz-target-amazon-athena-work-groups-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workGroups.createWorkGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkGroups.CreateWorkGroupError](src/resources/work-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workGroups.createWorkGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkGroups.CreateWorkGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkGroup(request: WorkGroups.DeleteWorkGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, WorkGroups.DeleteWorkGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workGroups.deleteWorkGroup({
    xAmzTarget: XAmzTargetDeleteWorkGroup.AmazonAthenaDeleteWorkGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkGroups.DeleteWorkGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workGroups
  .deleteWorkGroup({ xAmzTarget: XAmzTargetDeleteWorkGroup.AmazonAthenaDeleteWorkGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteWorkGroup](src/models/xamz-target-delete-work-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workGroups.deleteWorkGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkGroups.DeleteWorkGroupError](src/resources/work-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workGroups.deleteWorkGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkGroups.DeleteWorkGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkGroup(request: WorkGroups.GetWorkGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, WorkGroups.GetWorkGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the workgroup with the specified name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workGroups.getWorkGroup({ xAmzTarget: XAmzTargetGetWorkGroup.AmazonAthenaGetWorkGroup });
} catch (err) {
  // TODO: Handle 'err' of type WorkGroups.GetWorkGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workGroups
  .getWorkGroup({ xAmzTarget: XAmzTargetGetWorkGroup.AmazonAthenaGetWorkGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetWorkGroup](src/models/xamz-target-get-work-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workGroups.getWorkGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkGroups.GetWorkGroupError](src/resources/work-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workGroups.getWorkGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkGroups.GetWorkGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkGroups(request: WorkGroups.ListWorkGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, WorkGroups.ListWorkGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists available workgroups for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workGroups.listWorkGroups({ xAmzTarget: XAmzTargetListWorkGroups.AmazonAthenaListWorkGroups });
} catch (err) {
  // TODO: Handle 'err' of type WorkGroups.ListWorkGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workGroups
  .listWorkGroups({ xAmzTarget: XAmzTargetListWorkGroups.AmazonAthenaListWorkGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListWorkGroups](src/models/xamz-target-list-work-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workGroups.listWorkGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkGroups.ListWorkGroupsError](src/resources/work-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workGroups.listWorkGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkGroups.ListWorkGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkGroup(request: WorkGroups.UpdateWorkGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, WorkGroups.UpdateWorkGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only ConfigurationUpdates can be specified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workGroups.updateWorkGroup({
    xAmzTarget: XAmzTargetUpdateWorkGroup.AmazonAthenaUpdateWorkGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkGroups.UpdateWorkGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workGroups
  .updateWorkGroup({ xAmzTarget: XAmzTargetUpdateWorkGroup.AmazonAthenaUpdateWorkGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateWorkGroup](src/models/xamz-target-update-work-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workGroups.updateWorkGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkGroups.UpdateWorkGroupError](src/resources/work-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workGroups.updateWorkGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkGroups.UpdateWorkGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAthenaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

