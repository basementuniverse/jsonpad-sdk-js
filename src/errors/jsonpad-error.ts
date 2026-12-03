import { ResponseMeta } from '../types/response-meta';

/**
 * Thrown when the API responds with an error status
 */
export class JSONPadError extends Error {
  /**
   * The HTTP status code, e.g. 429
   */
  public readonly status: number;

  /**
   * The jsonpad error code, e.g. 10007, or null if the response wasn't a
   * jsonpad error
   */
  public readonly code: number | null;

  /**
   * The jsonpad error name, e.g. 'RATE_LIMIT_EXCEEDED', or null if the
   * response wasn't a jsonpad error
   */
  public readonly errorName: string | null;

  /**
   * Rate limit and quota information from the response
   */
  public readonly meta: ResponseMeta;

  /**
   * Structured information about the error, when the API sends any: the
   * diagnostics for write rules that don't compile, the tests that failed,
   * or the rule that refused a write
   */
  public readonly details: Record<string, any> | null;

  /**
   * The API's message, e.g. "Validation error (...)" or the message a write
   * rule's author wrote, or null if the response wasn't a jsonpad error
   *
   * `message` is the same, falling back to the response body (or the status)
   * when the response wasn't a jsonpad error
   */
  public readonly apiMessage: string | null;

  /**
   * The raw response body
   */
  public readonly body: string;

  public constructor(status: number, body: string, meta: ResponseMeta) {
    let parsed: any = null;
    try {
      parsed = JSON.parse(body);
    } catch {}

    const apiMessage =
      typeof parsed?.message === 'string' ? parsed.message : null;

    // Since 3.0, the message is the API's message, for showing to a person.
    // Before, it was the raw response body, which is still in `body`
    super(apiMessage ?? (body || `HTTP ${status}`));

    this.name = 'JSONPadError';
    this.status = status;
    this.body = body;
    this.apiMessage = apiMessage;
    this.code = typeof parsed?.code === 'number' ? parsed.code : null;
    this.errorName = typeof parsed?.name === 'string' ? parsed.name : null;
    this.details =
      parsed?.details && typeof parsed.details === 'object'
        ? parsed.details
        : null;
    this.meta = meta;
  }

  /**
   * How many seconds to wait before retrying, when the API says: on a 429
   * response, or a 409 INDEX_BUILDING response for an index that is still
   * being built
   */
  public get retryAfter(): number | null {
    return this.meta.retryAfter;
  }
}
