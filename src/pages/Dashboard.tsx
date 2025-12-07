import { KpiCard } from "@/components/KpiCard";
import { FilterBar } from "@/components/FilterBar";
import {
  kpiData,
  inboundVsCompletedData,
  slaStatusData,
  openItemsByDestinationData,
  intentMixData,
} from "@/data/dashboardData";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      <FilterBar />

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard
          title="Inbound Items"
          value={kpiData.inboundItems.value}
          trend={kpiData.inboundItems.trend}
          variant="default"
        />
        <KpiCard
          title="Completed Items"
          value={kpiData.completedItems.value}
          trend={kpiData.completedItems.trend}
          variant="success"
        />
        <KpiCard
          title="At-Risk (SLA)"
          value={kpiData.atRisk.value}
          trend={kpiData.atRisk.trend}
          variant="warning"
        />
        <KpiCard
          title="Breached (SLA)"
          value={kpiData.breached.value}
          trend={kpiData.breached.trend}
          variant="danger"
        />
        <KpiCard
          title="Automation Rate"
          value={kpiData.automationRate.value}
          trend={kpiData.automationRate.trend}
          variant="success"
        />
        <KpiCard
          title="Exception Rate"
          value={kpiData.exceptionRate.value}
          trend={kpiData.exceptionRate.trend}
          variant="default"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart: Inbound vs Completed */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Inbound vs Completed</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={inboundVsCompletedData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="completed" stroke="hsl(var(--success))" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="inbound" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart: SLA Status */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">SLA Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={slaStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {slaStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart: Open Items by Destination */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Open Items by Destination</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={openItemsByDestinationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="destination" stroke="hsl(var(--muted-foreground))" fontSize={11} angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Horizontal Bar Chart: Intent Mix */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Intent Mix</h3>
          <div className="space-y-4 mt-6">
            {intentMixData.map((item) => (
              <div key={item.intent} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground font-medium">{item.intent}</span>
                  <span className="text-muted-foreground">{item.value}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
