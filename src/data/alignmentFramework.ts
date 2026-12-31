export type PerspectiveKey = "within" | "across" | "intelligence";
export type ScaleKey = "individual" | "team" | "organization";
export type TriangleEdgeKey = "top-left" | "top-right" | "base";

export interface PerspectiveRule {
  label: string;
  outcome: string;
  subtitle: string;
  activeEdges: TriangleEdgeKey[];
  title: string;
  summary: string;
  elements: ReadonlyArray<readonly [string, string]>;
}

export interface ScaleMeta {
  label: string;
  desc: string;
}

export const PERSPECTIVE_ORDER: ReadonlyArray<PerspectiveKey> = [
  "within",
  "across",
  "intelligence",
];

export const SCALE_ORDER: ReadonlyArray<ScaleKey> = [
  "individual",
  "team",
  "organization",
];

export const RULES: Record<PerspectiveKey, PerspectiveRule> = {
  within: {
    label: "WITHIN",
    outcome: "Coherence",
    subtitle: "Within the selected scale",
    activeEdges: [],
    title: "Internal coherence",
    summary:
      "Understanding, intention, and action remain connected within each participant.",
    elements: [
      ["Understanding", "What is understood about current conditions."],
      [
        "Intention",
        "The direction or outcome intended in response to the situation.",
      ],
      ["Action", "What is done in practice."],
    ],
  },
  across: {
    label: "ACROSS",
    outcome: "Coordination",
    subtitle: "Across participants",
    activeEdges: ["top-left", "top-right", "base"],
    title: "Alignment Across",
    summary:
      "Shared expectations and compatible priorities help coordinate actions across participants.",
    elements: [
      ["Expectations", "Shared clarity on roles and deliverables."],
      ["Priorities", "How participants order competing commitments."],
      ["Actions", "Actions coordinated around shared commitments."],
    ],
  },
  intelligence: {
    label: "INTELLIGENCE",
    outcome: "Continuity",
    subtitle: "Through active adaptation",
    activeEdges: ["top-left", "top-right", "base"],
    title: "Continuity through active adaptation",
    summary:
      "Alignment Intelligence recognizes changes within and across participants, evaluates their implications and supports timely adaptation.",
    elements: [
      ["Sense", "Detect changes within and across boundaries."],
      ["Evaluate", "Assess impact on coherence and coordination."],
      [
        "Adapt",
        "Adjust intentions, priorities or actions as conditions change.",
      ],
    ],
  },
};

export const SCALES: Record<ScaleKey, ScaleMeta> = {
  individual: {
    label: "Individual",
    desc: "Personal direction and follow-through",
  },
  team: {
    label: "Team",
    desc: "Shared goals, transitions, and accountability",
  },
  organization: {
    label: "Organization",
    desc: "Strategy, systems, and cross-unit execution",
  },
};

export const QUESTIONS: Record<
  ScaleKey,
  Record<PerspectiveKey, readonly [string, string, string]>
> = {
  individual: {
    within: [
      "Do I understand the conditions shaping my goal and the choices available to me?",
      "Does my intention reflect what matters to me under current conditions?",
      "Does my next action reflect what I intend to achieve?",
    ],
    across: [
      "Have I clarified what others expect of me and what I expect of them?",
      "Are my priorities compatible with the commitments I have made to others?",
      "Do my actions support the shared commitments I have made?",
    ],
    intelligence: [
      "What changes in my circumstances or relationships need attention?",
      "How do these changes affect my intentions and commitments?",
      "What can I adjust to keep my actions connected to what matters?",
    ],
  },
  team: {
    within: [
      "Does the team share a clear understanding of its goal and current conditions?",
      "Does the team share a clear intention about what it seeks to achieve?",
      "Do members’ responsibilities and actions reflect the team’s shared intention?",
    ],
    across: [
      "Have collaborating teams clarified their expectations at points of transition?",
      "Are the priorities of collaborating teams compatible with their shared commitments?",
      "Do teams coordinate their actions when shared timelines or dependencies change?",
    ],
    intelligence: [
      "Where are changes in capacity or dependencies beginning to affect the team?",
      "How might these changes affect team coherence and coordination with others?",
      "Which responsibilities or milestones should change to sustain continuity?",
    ],
  },
  organization: {
    within: [
      "Do leaders and operating teams share a current understanding of strategic conditions?",
      "Do operating priorities reflect the organization’s strategic intentions?",
      "Does execution reflect the commitments the organization has made?",
    ],
    across: [
      "Have functions and partners clarified expectations for shared delivery?",
      "Are competing priorities reconciled across functions and partners?",
      "Do decisions and actions across functions support the organization’s shared direction?",
    ],
    intelligence: [
      "Which changes in the operating environment could disrupt coherence or coordination?",
      "How do these changes affect strategic intent and commitments across functions?",
      "What should change in strategy, priorities, or execution to preserve continuity?",
    ],
  },
};

export const DRIFT: Record<
  ScaleKey,
  Record<PerspectiveKey, readonly [string, string, string]>
> = {
  individual: {
    within: [
      "A decision relies on assumptions that no longer hold.",
      "A stated goal has no clear next commitment.",
      "Daily effort no longer serves the intended goal.",
    ],
    across: [
      "Collaborators assume different delivery dates.",
      "Personal priorities compete with an agreed commitment.",
      "A late update leaves others working from an outdated plan.",
    ],
    intelligence: [
      "A change in capacity goes unnoticed until a deadline approaches.",
      "The effect of a personal delay on others remains unclear.",
      "An old plan continues after its assumptions have changed.",
    ],
  },
  team: {
    within: [
      "Members work from different assumptions about the goal.",
      "The team agrees on a goal without agreeing on ownership.",
      "Daily tasks diverge from the shared commitment.",
    ],
    across: [
      "At a transition, the receiving team lacks the information it needs to continue the work.",
      "Dependent teams rank the same work differently.",
      "Parallel work creates avoidable rework.",
    ],
    intelligence: [
      "A growing blocker is noticed only at the next milestone.",
      "The impact of a delay on partner teams goes unexamined.",
      "Ownership and milestones remain unchanged as dependencies shift.",
    ],
  },
  organization: {
    within: [
      "Operating teams work from an outdated strategic assumption.",
      "Operating mandates conflict with stated strategic intent.",
      "Delivery decisions diverge from organizational commitments.",
    ],
    across: [
      "Functions interpret shared service expectations differently.",
      "Portfolio decisions leave competing unit priorities unresolved.",
      "Cross-unit actions undermine a shared delivery commitment.",
    ],
    intelligence: [
      "A market shift remains outside strategic reviews.",
      "A change is assessed locally without considering other functions.",
      "Governance continues to reinforce a plan that no longer fits conditions.",
    ],
  },
};

export const EXAMPLES: Record<
  ScaleKey,
  Record<PerspectiveKey, { change: string }>
> = {
  individual: {
    within: {
      change:
        "Available hours drop mid-week while a personal deliverable remains open.",
    },
    across: {
      change: "A personal delay affects a shared deadline with collaborators.",
    },
    intelligence: {
      change:
        "Recurring overload erodes both personal focus and external commitments.",
    },
  },
  team: {
    within: {
      change: "Ownership rotates while the sprint objective stays the same.",
    },
    across: {
      change: "Upstream delivery slips, straining downstream QA and launch.",
    },
    intelligence: {
      change: "Vendor constraints alter both team norms and partner timelines.",
    },
  },
  organization: {
    within: {
      change:
        "Leadership updates strategic priorities while units continue working from earlier plans.",
    },
    across: {
      change: "Sales, product, and support optimize for conflicting metrics.",
    },
    intelligence: {
      change: "Regulatory or market shifts disrupt multi-quarter execution.",
    },
  },
};

export const RESPONSES: Record<
  ScaleKey,
  Record<PerspectiveKey, readonly [string, string, string]>
> = {
  individual: {
    within: [
      "Review the assumptions behind the goal and update the next step using current information.",
      "Clarify what matters most and choose a commitment that reflects it.",
      "Adjust the next action to the time available while keeping the goal in view.",
    ],
    across: [
      "Confirm the expected date and level of support with collaborators.",
      "Review competing commitments and agree on which work takes priority.",
      "Share the change early and agree on a revised commitment with collaborators.",
    ],
    intelligence: [
      "Notice changes in capacity before making new commitments.",
      "Consider which commitments and relationships a delay could affect.",
      "Review personal priorities and renegotiate commitments that are no longer sustainable.",
    ],
  },
  team: {
    within: [
      "Review the goal and current constraints together so members can work from a shared understanding.",
      "Agree on the intended outcome and clarify what each member is responsible for.",
      "Revisit daily responsibilities and connect them to the team’s shared goal.",
    ],
    across: [
      "Confirm what information and decisions the receiving team needs at the next transition.",
      "Agree on a shared order of work with the teams that depend on it.",
      "Review the transition together and clarify who will act on each next step.",
    ],
    intelligence: [
      "Review emerging blockers and capacity changes before the next milestone.",
      "Assess how the delay affects both the team’s work and dependent teams.",
      "Revise responsibilities or milestones with affected teams and confirm the updated plan.",
    ],
  },
  organization: {
    within: [
      "Review strategic assumptions with leaders and operating teams.",
      "Connect strategic intentions to operating priorities and decisions.",
      "Review delivery decisions against the commitments the organization has made.",
    ],
    across: [
      "Clarify shared service expectations with functions and partners.",
      "Resolve competing portfolio priorities through an explicit discussion of trade-offs.",
      "Agree on cross-functional actions that support the shared delivery commitment.",
    ],
    intelligence: [
      "Bring emerging market and operating changes into strategic reviews.",
      "Assess the implications for strategic intent and commitments across functions.",
      "Adjust strategy or operating decisions with the functions and partners affected.",
    ],
  },
};
