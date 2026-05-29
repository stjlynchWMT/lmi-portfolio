/**
 * data.js — WII Project Portfolio
 *
 * Edit this file to update project content.
 * Each field maps directly to a section on the Project Page.
 *
 * STATUS options: "Active" | "Complete" | "On Hold" | "Draft"
 * IMPACT TYPE options: "Decisions" | "Dollars" | "Behavior" | (any label)
 */

window.WII_PROJECT = {

  // ── Project identity ───────────────────────────────────────
  name:   "Speed + Structure",
  lead:   "Stephen",
  status: "Active",

  // ── Narrative (left column) ────────────────────────────────
  description:
    "A redesigned labor market data pipeline that cuts analyst " +
    "time-to-insight from weeks to hours. Combines automated data " +
    "ingestion, a standardized schema, and a self-serve query layer " +
    "to make LMI analysis reproducible, fast, and scalable.",

  whyItMatters:
    "When labor market conditions shift — wage pressure, attrition " +
    "spikes, regional tightening — Walmart needs to move fast. " +
    "This project removes the structural friction that was slowing " +
    "the team down and preventing us from being a real-time signal " +
    "for the business.",

  // ── Impact (right column) ─────────────────────────────────
  impactType:      "Decisions",
  impactStatement:
    "Informs $100M+ in annual workforce capital allocation decisions " +
    "across 4,600 store locations and 100+ People partners.",

  // ── Key facts ─────────────────────────────────────────────
  audience:          "People Analytics · Total Rewards · Store Operations",
  officerStakeholder: "Angela, VP People Analytics",
  origin:
    "Recurring bottleneck: analysts spending 60–70% of time on " +
    "data preparation rather than insight generation.",

  // ── Artifact link ─────────────────────────────────────────
  // Set to the URL of your deliverable. Use "#" to hide the button.
  link: "#",

};
