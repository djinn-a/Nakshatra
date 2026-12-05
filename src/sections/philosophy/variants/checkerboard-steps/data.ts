export interface MethodologyStepItem {
  num: string;
  title: string;
  desc: string;
}

export const CHECKERBOARD_STEPS_DATA = {
  eyebrow: "OUR METHODOLOGY",
  title: "Five disciplined stages from discovery to scale",
  description: "Every platform engagement follows a transparent, measurable delivery cadence engineered to eliminate rework and production surprises.",
  steps: [
    { num: "01", title: "Discover", desc: "Audit current systems, bottlenecks, and compliance boundaries across every workload." },
    { num: "02", title: "Architect", desc: "Design resilient target topologies with clear SLOs, security gates, and cost guardrails." },
    { num: "03", title: "Build", desc: "Ship modular infrastructure and services in short, automated verification loops." },
    { num: "04", title: "Validate", desc: "Run chaos drills, load benchmarks, and zero-trust penetration checks before cutover." },
    { num: "05", title: "Scale", desc: "Hand over runbooks, observability dashboards, and self-service golden paths." },
  ] as MethodologyStepItem[],
};
