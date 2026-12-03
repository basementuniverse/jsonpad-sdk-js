import { JSONPadError } from '../errors/jsonpad-error';

export type RetryEventDetail = {
  /**
   * Which retry this is, starting at 1
   */
  attempt: number;

  /**
   * How many seconds the SDK will wait before retrying
   */
  wait: number;

  /**
   * The error the request failed with (a 429, or a 409 INDEX_BUILDING)
   */
  error: JSONPadError;
};

/**
 * Dispatched by a JSONPad instance, when it was created with the `retry`
 * option, each time it's about to wait and retry a request
 */
export class RetryEvent extends globalThis.Event {
  public readonly detail: RetryEventDetail;

  public constructor(detail: RetryEventDetail) {
    super('retry');
    this.detail = detail;
  }
}
