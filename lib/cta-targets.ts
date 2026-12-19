export const ctaTargets = {
  home: "#home",
  memberships: "#membership",
  freeTrial: "#contact",
  join: "#membership",
  talkToTeam: "#contact",
} as const;

export type CtaTarget = (typeof ctaTargets)[keyof typeof ctaTargets];
