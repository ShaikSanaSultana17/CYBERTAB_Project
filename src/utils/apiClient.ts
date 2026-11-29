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
      throw new Error((parsed as { error: string }).error);
    }
    throw new Error(fallbackMessage);
  }

  if (
    !isJson ||
    parsed === null ||
    typeof parsed !== "object" ||
    Array.isArray(parsed)
  ) {
    throw new Error(fallbackMessage);
  }

  return parsed as T;
}
