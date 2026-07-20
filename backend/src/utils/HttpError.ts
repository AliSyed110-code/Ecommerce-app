export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export const badRequest = (message: string): HttpError =>
  new HttpError(400, message);

export const notFound = (message: string): HttpError =>
  new HttpError(404, message);
