import React from "react";

export default function ScheduleView({ planData, schedule, onToggleComplete, onReset }) {
  if (!schedule || schedule.length === 0) return null;

  const totalTasks = schedule.flat().length;
  const completedTasks = schedule.flat().filter(t => t.completed).length;
  const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks * 100).toFixed(1) : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const examDate = new Date(planData.examDate);
  const daysRemaining = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));

  // Calculate total hours
  const totalHoursPlanned = schedule.flat().reduce((sum, task) => sum + task.hours, 0);
  const hoursCompleted = schedule.flat()
    .filter(t => t.completed)
    .reduce((sum, task) => sum + task.hours, 0);

  // Find current day (first day with incomplete tasks)
  const currentDayIndex = schedule.findIndex(day => 
    day.some(task => !task.completed)
  );
  const currentDay = currentDayIndex === -1 ? schedule.length : currentDayIndex + 1;

  return (
    <div className="schedule-container" style={styles.scheduleContainer}>
      <div style={styles.scheduleHeader}>
        <div>
          <h2 style={styles.scheduleTitle}>📅 Your Study Schedule</h2>
          <p style={styles.scheduleSubtitle}>
            {daysRemaining > 0 
              ? `${daysRemaining} day${daysRemaining !== 1 ? 's' : ''} until exam` 
              : daysRemaining === 0 
              ? 'Exam is today!' 
              : 'Exam has passed'}
          </p>
        </div>
        <button onClick={onReset} style={styles.resetBtn} aria-label="Reset study plan">
          🔄 Reset Plan
        </button>
      </div>

      {/* Stats Dashboard */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📊</div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Overall Progress</div>
            <div style={styles.statValue}>{progressPercent}%</div>
            <div style={styles.statDetail}>
              {completedTasks} / {totalTasks} tasks
            </div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>⏰</div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Study Hours</div>
            <div style={styles.statValue}>
              {hoursCompleted.toFixed(1)}h / {totalHoursPlanned.toFixed(1)}h
            </div>
            <div style={styles.statDetail}>
              {planData.hoursPerDay}h per day goal
            </div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>📍</div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Current Day</div>
            <div style={styles.statValue}>
              Day {currentDay} / {schedule.length}
            </div>
            <div style={styles.statDetail}>
              {schedule.length - currentDay + 1} days left
            </div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon}>📚</div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Subjects</div>
            <div style={styles.statValue}>{planData.subjects.length}</div>
            <div style={styles.statDetail}>
              {planData.subjects.map(s => s.name).join(', ')}
            </div>
          </div>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div style={styles.progressSection}>
        <div style={styles.progressHeader}>
          <span style={styles.progressLabel}>Overall Progress</span>
          <span style={styles.progressValue}>{progressPercent}%</span>
        </div>
        <div style={styles.progressBar}>
          <div 
            style={{
              ...styles.progressFill,
              width: `${progressPercent}%`,
              background: progressPercent === 100 
                ? '#10b981' 
                : progressPercent >= 50 
                ? '#3b82f6' 
                : '#f59e0b'
            }} 
          />
        </div>
      </div>

      {/* Daily Schedule */}
      <div style={styles.daysContainer}>
        {schedule.map((day, dayIndex) => {
          const dayComplete = day.every(task => task.completed);
          const dayTasksCompleted = day.filter(t => t.completed).length;
          const dayProgress = (dayTasksCompleted / day.length * 100).toFixed(0);
          const isCurrentDay = dayIndex === currentDayIndex;
          const isPastDay = dayIndex < currentDayIndex;

          return (
            <div 
              key={dayIndex} 
              style={{
                ...styles.dayCard,
                borderLeft: dayComplete 
                  ? '4px solid #10b981' 
                  : isCurrentDay 
                  ? '4px solid #3b82f6' 
                  : '4px solid #e5e7eb',
                background: isPastDay && !dayComplete ? '#fef3c7' : '#ffffff'
              }}
            >
              <div style={styles.dayHeader}>
                <div style={styles.dayTitleSection}>
                  <h4 style={styles.dayTitle}>
                    {isCurrentDay && <span style={styles.currentBadge}>Current</span>}
                    Day {dayIndex + 1}
                    {dayComplete && <span style={styles.completeBadge}>✓ Complete</span>}
                  </h4>
                  <div style={styles.dayMeta}>
                    {day.reduce((sum, t) => sum + t.hours, 0).toFixed(1)}h total
                  </div>
                </div>
                <div style={styles.dayProgressCircle}>
                  <svg width="60" height="60" style={styles.progressCircleSvg}>
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="5"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      fill="none"
                      stroke={dayComplete ? "#10b981" : "#3b82f6"}
                      strokeWidth="5"
                      strokeDasharray={`${(dayProgress / 100) * 157} 157`}
                      strokeLinecap="round"
                      transform="rotate(-90 30 30)"
                    />
                  </svg>
                  <div style={styles.progressCircleText}>{dayProgress}%</div>
                </div>
              </div>

              <div style={styles.tasksContainer}>
                {day.map((task, taskIndex) => (
                  <div 
                    key={taskIndex} 
                    style={{
                      ...styles.taskRow,
                      background: task.completed ? '#f0fdf4' : '#ffffff',
                      borderLeft: task.completed ? '3px solid #10b981' : '3px solid transparent'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => onToggleComplete(dayIndex, taskIndex)}
                      style={styles.checkbox}
                      id={`task-${dayIndex}-${taskIndex}`}
                      aria-label={`Mark ${task.name} as ${task.completed ? 'incomplete' : 'complete'}`}
                    />
                    <label
                      htmlFor={`task-${dayIndex}-${taskIndex}`}
                      style={{
                        ...styles.taskLabel,
                        textDecoration: task.completed ? 'line-through' : 'none',
                        opacity: task.completed ? 0.7 : 1
                      }}
                    >
                      <div style={styles.taskInfo}>
                        <strong style={styles.taskName}>{task.name}</strong>
                        <div style={styles.taskMeta}>
                          <span style={styles.taskMetaItem}>
                            ⏱️ {task.hours}h
                          </span>
                          <span style={styles.taskMetaItem}>
                            📄 ~{task.topicsCovered} topic{task.topicsCovered !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion Message */}
      {progressPercent === 100 && (
        <div style={styles.completionMessage}>
          <div style={styles.completionIcon}>🎉</div>
          <h3 style={styles.completionTitle}>Congratulations!</h3>
          <p style={styles.completionText}>
            You've completed your entire study plan. Good luck on your exam!
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  scheduleContainer: {
    background: '#ffffff',
    padding: '32px',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
  },
  scheduleHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '24px',
    flexWrap: 'wrap',
    gap: '16px'
  },
  scheduleTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 4px 0'
  },
  scheduleSubtitle: {
    fontSize: '14px',
    color: '#6b7280',
    margin: 0
  },
  resetBtn: {
    padding: '10px 20px',
    background: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'background 0.2s'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px'
  },
  statCard: {
    background: '#f9fafb',
    padding: '16px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    border: '1px solid #e5e7eb'
  },
  statIcon: {
    fontSize: '32px'
  },
  statContent: {
    flex: 1
  },
  statLabel: {
    fontSize: '12px',
    color: '#6b7280',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  statValue: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#111827',
    margin: '4px 0'
  },
  statDetail: {
    fontSize: '13px',
    color: '#9ca3af',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  progressSection: {
    marginBottom: '24px'
  },
  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px'
  },
  progressLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151'
  },
  progressValue: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#3b82f6'
  },
  progressBar: {
    width: '100%',
    height: '12px',
    background: '#e5e7eb',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    transition: 'width 0.5s ease, background 0.3s ease',
    borderRadius: '6px'
  },
  daysContainer: {
    display: 'grid',
    gap: '16px'
  },
  dayCard: {
    padding: '20px',
    background: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
    transition: 'box-shadow 0.2s'
  },
  dayHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  dayTitleSection: {
    flex: 1
  },
  dayTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 4px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap'
  },
  currentBadge: {
    fontSize: '11px',
    padding: '4px 8px',
    background: '#3b82f6',
    color: 'white',
    borderRadius: '4px',
    fontWeight: '600',
    textTransform: 'uppercase'
  },
  completeBadge: {
    fontSize: '11px',
    padding: '4px 8px',
    background: '#10b981',
    color: 'white',
    borderRadius: '4px',
    fontWeight: '600'
  },
  dayMeta: {
    fontSize: '14px',
    color: '#6b7280'
  },
  dayProgressCircle: {
    position: 'relative',
    width: '60px',
    height: '60px'
  },
  progressCircleSvg: {
    transform: 'rotate(-90deg)'
  },
  progressCircleText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '13px',
    fontWeight: '700',
    color: '#374151'
  },
  tasksContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  taskRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '8px',
    transition: 'background 0.2s, border-left 0.2s'
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    accentColor: '#3b82f6'
  },
  taskLabel: {
    flex: 1,
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  },
  taskInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  taskName: {
    fontSize: '15px',
    color: '#111827',
    fontWeight: '600'
  },
  taskMeta: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  taskMetaItem: {
    fontSize: '13px',
    color: '#6b7280'
  },
  completionMessage: {
    marginTop: '32px',
    padding: '32px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    borderRadius: '16px',
    textAlign: 'center',
    color: 'white'
  },
  completionIcon: {
    fontSize: '64px',
    marginBottom: '16px'
  },
  completionTitle: {
    fontSize: '28px',
    fontWeight: '700',
    margin: '0 0 12px 0'
  },
  completionText: {
    fontSize: '16px',
    margin: 0,
    opacity: 0.95
  }
};