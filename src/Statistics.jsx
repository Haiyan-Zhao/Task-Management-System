import StatsSummary from './StatsSummary';
import StatsCourseChart from './StatsCourseChart';
import StatsPriorityChart from './StatsPriorityChart';
import StatsCompletionChart from './StatsCompletionChart';
import Loading from './Loading';
import "./Statistics.css";

const Statistics = ({ assignments, isStatsLoading }) => {


    if (isStatsLoading) {
        return <Loading>Loading statistics...</Loading>;
    }

    return (
        <div>
            <h2 className="statistics-title">Assignment Statistics</h2>
            <StatsSummary assignments={assignments} />
            <div>
                <StatsCourseChart assignments={assignments} />
                <StatsPriorityChart assignments={assignments} />
                <StatsCompletionChart assignments={assignments} />
            </div>
        </div>
    );
};

export default Statistics;