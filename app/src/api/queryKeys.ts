export const queryKeys = {
  areas: {
    list: ["areas", "list"] as const,
  },
  checks: {
    /** Prefix of every checks query; invalidate it after creating a check. */
    all: ["checks"] as const,
    byDate: (date: string) => ["checks", "byDate", date] as const,
    byArea: (areaId: string) => ["checks", "byArea", areaId] as const,
    recent: ["checks", "recent"] as const,
  },
};
