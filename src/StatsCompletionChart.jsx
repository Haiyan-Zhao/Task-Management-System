import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { CHART_COLORS } from './constants';
import { calculateCompletionStats } from './statsCalculations';
import './StatsChart.css';

const StatsCompletionChart = ({ assignments }) => {
  const completionData = calculateCompletionStats(assignments);

  return (
    <div className="stats-chart-container">
      <p className="stats-chart-title">Completion Status</p>
      <ResponsiveContainer className="stats-chart-responsive">
        <PieChart>
          <Pie data={completionData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, percentage }) => `${name}: ${percentage}%`}
          >
            {completionData.map((entry) => (
              <Cell
                key={`cell-${entry.name}`}
                fill={CHART_COLORS[entry.name.toUpperCase()]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsCompletionChart;