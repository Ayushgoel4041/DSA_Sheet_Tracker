/**
 * Central place for environment validation and secrets.
 * In production, JWT_SECRET must be set and strong enough.
 */

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  const isProd = process.env.NODE_ENV === "production";

  if (isProd) {
    if (!secret || secret.length < 32) {
      throw new Error(
        "JWT_SECRET must be set to a random string of at least 32 characters in production"
      );
    }
    return secret;
  }

  return secret || "dev-only-do-not-use-in-production";
}

export function ensureProductionConfig() {
  if (process.env.NODE_ENV !== "production") return;

  getJwtSecret();

  const uri = process.env.MONGODB_URI || "";
  if (!uri || uri.includes("127.0.0.1") || uri.includes("localhost")) {
    console.warn(
      "[dsa-sheet] Warning: use a hosted MongoDB URI (e.g. MongoDB Atlas) in production."
    );
  }
}
