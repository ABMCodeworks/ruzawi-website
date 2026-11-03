// Retired pupil-application endpoint. Do not parse uploads, forward to the
// internal API, or email application contents. All intake uses the new portal.
export async function handler() {
  return {
    statusCode: 410,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
    body: JSON.stringify({
      message: "This application form has been retired. Please visit /online-applications to continue through the school application portal.",
    }),
  };
}
