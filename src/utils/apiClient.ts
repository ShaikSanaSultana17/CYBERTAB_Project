export class ApiResponseError extends Error {
  status: number;
  isJson: boolean;

  constructor(message: string, status: number, isJson: boolean) {
    super(message);
    this.name = "ApiResponseError";
    this.status = status;
    this.isJson = isJson;
  }
}

export async function readApiResponse<T>(
  response: Response,
  fallbackMessage: string
): Promise<T> {
  const rawText = await response.text();
  let parsed: unknown = null;
  let isJson = false;

  try {
    if (rawText && rawText.trim().length > 0) {
      parsed = JSON.parse(rawText);
      isJson = true;
    }
  } catch {
    isJson = false;
  }

  if (!response.ok) {
    if (
      isJson &&
      parsed !== null &&
      typeof parsed === "object" &&
      "error" in parsed &&
      typeof (parsed as { error?: unknown }).error === "string" &&
      (parsed as { error: string }).error.trim().length > 0
    ) {
      throw new ApiResponseError(
        (parsed as { error: string }).error,
        response.status,
        true
      );
    }
    throw new ApiResponseError(fallbackMessage, response.status, isJson);
  }

  if (
    !isJson ||
    parsed === null ||
    typeof parsed !== "object" ||
    Array.isArray(parsed)
  ) {
    throw new ApiResponseError(fallbackMessage, response.status, isJson);
  }

  return parsed as T;
}
