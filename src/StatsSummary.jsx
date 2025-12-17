import { calculateCompletionRate } from './statsCalculations';
import "./StatsSummary.css";

const StatsSummary = ({ assignments }) => {
  const completionRate = calculateCompletionRate(assignments);
  const totalAssignments = Object.values(assignments).length;

  return (
    <div className="summary">
      <p>Total Assignments: {totalAssignments}</p>
      <p>Completion Rate: {completionRate}%</p>
    </div>
  );
};

export default StatsSummary;