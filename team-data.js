/**
 * team-data.js — WII Team members
 *
 * hasPanel: false = Beila's card is informational only (no peek panel)
 * hasPanel: true  = hover to peek, click to pin the detail panel
 */

window.WII_TEAM = [
  {
    id: 'beila',
    name: 'Beila LeBoeuf',
    title: 'Head of Labor Market Intelligence',
    photo: 'beila-leboeuf.jpg',
    bio: 'Sets the strategic direction for how Walmart understands and responds to workforce trends. Leads the LMI team in translating labor market signals into decisions that move the business.',
    hasPanel: false,
  },
  {
    id: 'stephen',
    name: 'Stephen Lynch',
    title: 'Workforce Intelligence Strategy Lead',
    photo: 'stephen-lynch.jpg',
    bio: 'Bridges labor market research and business strategy — translating complex workforce dynamics into the decisions that shape how Walmart competes for talent at scale.',
    hasPanel: true,
    projects: [
      { name: 'Speed + Structure', status: 'Active' },
    ],
    impactType: 'Decisions',
    impact: 'Informs $100M+ in annual workforce capital allocation decisions across 4,600 store locations and 100+ People partners.',
  },
  {
    id: 'melissa',
    name: 'Melissa Landers',
    title: 'Principal, Data Analyst',
    photo: 'MLanders - Badge Pic.jpg',
    bio: 'Transforms raw labor market data into reliable, decision-ready intelligence. Owns the analytical infrastructure that powers the team\'s core insights.',
    hasPanel: true,
    projects: [
      { name: 'Placeholder Project', status: 'Active' },
    ],
    impactType: 'Decisions',
    impact: 'Placeholder impact statement — update with Melissa\'s actual impact.',
  },
  {
    id: 'josh',
    name: 'Josh Witter',
    title: 'Senior Manager, Economist',
    photo: 'Josh Witter Fancy.png',
    bio: 'Applies economic frameworks to labor market analysis — modeling wage dynamics, supply-demand shifts, and macro signals that shape Walmart\'s talent strategy.',
    hasPanel: true,
    projects: [
      { name: 'S+S Insights', status: 'Active' },
    ],
    impactType: 'Decisions',
    impact: 'Placeholder impact statement — update with Josh\'s actual impact.',
  },
];
