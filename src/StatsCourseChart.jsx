import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { CHART_COLORS } from './constants';
import { calculateCourseStats } from './statsCalculations';
import './StatsChart.css';

const StatsCourseChart = ({ assignments }) => {
  const courseData = calculateCourseStats(assignments);

  return (
    <div className="stats-chart-container">
      <p className="stats-chart-title">Assignments by Course</p>
      <ResponsiveContainer className="stats-chart-responsive">
        <BarChart data={courseData}>
          <XAxis dataKey="name" className="stats-chart-axis"/>
          <YAxis className="stats-chart-axis"/>
          <Bar dataKey="count" fill={CHART_COLORS.PRIMARY} className="stats-chart-bar"/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsCourseChart;