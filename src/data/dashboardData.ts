export const kpiData = {
  inboundItems: { value: 1881, trend: { value: "+12%", isPositive: true } },
  completedItems: { value: 1750, trend: { value: "+8%", isPositive: true } },
  atRisk: { value: 245, trend: { value: "-5%", isPositive: true } },
  breached: { value: 89, trend: { value: "+3%", isPositive: false } },
  automationRate: { value: "76.4%", trend: { value: "+2.1%", isPositive: true } },
  exceptionRate: { value: "6.8%", trend: { value: "-1.2%", isPositive: true } },
};

export const inboundVsCompletedData = [
  { date: "11/18", completed: 240, inbound: 280 },
  { date: "11/19", completed: 260, inbound: 290 },
  { date: "11/20", completed: 250, inbound: 270 },
  { date: "11/21", completed: 280, inbound: 310 },
  { date: "11/22", completed: 270, inbound: 295 },
  { date: "11/23", completed: 290, inbound: 305 },
  { date: "11/24", completed: 285, inbound: 300 },
];

export const slaStatusData = [
  { name: "On Time", value: 1647, color: "hsl(var(--success))" },
  { name: "At Risk", value: 245, color: "hsl(var(--warning))" },
  { name: "Breached", value: 89, color: "hsl(var(--danger))" },
];

export const openItemsByDestinationData = [
  { destination: "Claims Processing", value: 450 },
  { destination: "Prior Auth Team", value: 320 },
  { destination: "Member Services", value: 280 },
  { destination: "Appeals", value: 180 },
  { destination: "Eligibility", value: 150 },
];

export const intentMixData = [
  { intent: "Claims Submission", value: 45, color: "hsl(var(--primary))" },
  { intent: "Prior Authorization", value: 25, color: "hsl(var(--success))" },
  { intent: "EOB Request", value: 18, color: "hsl(var(--warning))" },
  { intent: "Appeals", value: 12, color: "hsl(var(--danger))" },
];
