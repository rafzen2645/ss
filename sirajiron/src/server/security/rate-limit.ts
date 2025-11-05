import { RateLimiterMemory } from "rate-limiter-flexible";

const formLimiter = new RateLimiterMemory({
  points: Number(process.env.RATE_LIMIT_MAX_REQUESTS ?? 20),
  duration: Number(process.env.RATE_LIMIT_WINDOW_MINUTES ?? 10) * 60,
});

export async function checkRateLimit(key: string) {
  try {
    await formLimiter.consume(key);
    return { success: true } as const;
  } catch (error) {
    return { success: false } as const;
  }
}
