import prisma from "@/lib/db";

export type PlanKey = "free" | "newbie" | "professional" | "business";

export const DEFAULT_LIMITS = {
  free: { daily: 5, monthly: 0 },
  newbie: { daily: 0, monthly: 500 },
  professional: { daily: 0, monthly: 1000 },
  business: { daily: 0, monthly: 5000 },
} as const;

export async function getUserPlanAndLimits(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { plan: true },
  });
  if (!user) throw new Error("User not found");

  // Resolve limits from Plan record if present; otherwise fall back to defaults by name mapping
  const planKey = (user.plan?.id || "free").toLowerCase() as PlanKey;
  const defaults = DEFAULT_LIMITS[planKey] ?? DEFAULT_LIMITS.free;

  return {
    user,
    planId: user.plan?.id ?? "free",
    dailyLimit: user.plan?.dailyPageLimit ?? defaults.daily,
    monthlyLimit: user.plan?.monthlyPageLimit ?? defaults.monthly,
  };
}

export function startOfTodayMinus24h(): Date {
  const now = new Date();
  return new Date(now.getTime() - 24 * 60 * 60 * 1000);
}

export function startOfCurrentMonth(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export async function countPagesUsedInLast24Hours(
  userId: string
): Promise<number> {
  const since = startOfTodayMinus24h();
  const agg = await prisma.pageUsageEvent.aggregate({
    _sum: { pages: true },
    where: { userId, createdAt: { gte: since } },
  });
  return agg._sum.pages ?? 0;
}

export async function countPagesUsedInCurrentMonth(
  userId: string
): Promise<number> {
  const since = startOfCurrentMonth();
  const agg = await prisma.pageUsageEvent.aggregate({
    _sum: { pages: true },
    where: { userId, createdAt: { gte: since } },
  });
  return agg._sum.pages ?? 0;
}

export async function canConsumePages(
  userId: string,
  pages: number
): Promise<{
  allowed: boolean;
  reason?: string;
  remaining?: number;
}> {
  const { dailyLimit, monthlyLimit, planId } = await getUserPlanAndLimits(
    userId
  );

  if (planId.toLowerCase() === "free") {
    const used = await countPagesUsedInLast24Hours(userId);
    const remaining = Math.max(0, dailyLimit - used);
    if (pages > remaining) {
      return {
        allowed: false,
        reason: `Daily limit reached. Remaining: ${remaining}`,
        remaining,
      };
    }
    return { allowed: true, remaining: remaining - pages };
  }

  const usedMonth = await countPagesUsedInCurrentMonth(userId);
  const remaining = Math.max(0, monthlyLimit - usedMonth);
  if (pages > remaining) {
    return {
      allowed: false,
      reason: `Monthly limit reached. Remaining: ${remaining}`,
      remaining,
    };
  }
  return { allowed: true, remaining: remaining - pages };
}

export async function recordUsage(userId: string, pages: number) {
  await prisma.pageUsageEvent.create({ data: { userId, pages } });
}

export async function enforceAndRecordUsage(userId: string, pages: number) {
  const check = await canConsumePages(userId, pages);
  if (!check.allowed) return check;
  await recordUsage(userId, pages);
  return check;
}
