/** The id that matches a server error to its log line. Browser errors have none. */
export function errorReference(error: unknown) {
  if (error instanceof Error && "digest" in error && typeof error.digest === "string") {
    return error.digest;
  }
  return null;
}
