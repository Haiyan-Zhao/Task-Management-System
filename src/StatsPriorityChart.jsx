import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { CHART_COLORS } from './constants';
import { calculatePriorityStats } from './statsCalculations';
import './StatsChart.css';

const StatsPriorityChart = ({ assignments }) => {
  const priorityData = calculatePriorityStats(assignments);

  return (
    <div className="stats-chart-container">
      <p className="stats-chart-title">Priority Distribution</p>
      <ResponsiveContainer className="stats-chart-responsive">
        <PieChart>
          <Pie
            data={priorityData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, percentage }) => `${name}: ${percentage}%`}
          >
            {priorityData.map((entry) => (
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

export default StatsPriorityChart;