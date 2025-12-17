import "./Controls.css";

function Controls({ onLogout, onRefresh, onToggleStats, showStats, hasAssignments }) {

    const handleToggleStats = () => {
        if (!hasAssignments) {
            onToggleStats(false);
            return;
        }
        onToggleStats(true);
    };

    return (
        <div className="controls">
            <button onClick={onLogout} className="controls__logout">
                Logout
            </button>

            <button onClick={onRefresh} className="controls__refresh">
                Refresh
            </button>

            <button onClick={handleToggleStats} className="controls__stats">
                {showStats ? 'Close Statistics' : 'Toggle Statistics'}
            </button>

        </div>
    );
}

export default Controls;