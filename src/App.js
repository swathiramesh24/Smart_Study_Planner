import React, { useState, useEffect } from "react";
import PlannerForm from "./components/PlannerForm";
import ScheduleView from "./components/ScheduleView";
import { generateSchedule } from "./utils/scheduler";

export default function App() {
  const [planData, setPlanData] = useState(null);
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('smartStudyPlanner');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setPlanData(data.planData);
        setSchedule(data.schedule);
      } catch (e) {
        console.error('Failed to load saved data:', e);
        // Clear corrupted data
        localStorage.removeItem('smartStudyPlanner');
      }
    }
  }, []);

  useEffect(() => {
    if (planData && schedule.length > 0) {
      try {
        localStorage.setItem('smartStudyPlanner', JSON.stringify({
          planData,
          schedule,
          lastUpdated: new Date().toISOString()
        }));
      } catch (e) {
        console.error('Failed to save data:', e);
      }
    }
  }, [planData, schedule]);

  const handleGenerate = (data) => {
    setPlanData(data);
    const newSchedule = generateSchedule(
      data.subjects,
      data.daysLeft,
      data.hoursPerDay
    );
    setSchedule(newSchedule);
  };

  const toggleComplete = (dayIndex, taskIndex) => {
    const updated = [...schedule];
    updated[dayIndex][taskIndex].completed = !updated[dayIndex][taskIndex].completed;
    setSchedule(updated);
  };

  const resetPlan = () => {
    if (window.confirm('Are you sure you want to reset your study plan? All progress will be lost.')) {
      setPlanData(null);
      setSchedule([]);
      localStorage.removeItem('smartStudyPlanner');
    }
  };

  return (
    <div style={styles.container}>
      <PlannerForm 
        onGenerate={handleGenerate} 
        initialData={planData}
      />
      {planData && (
        <ScheduleView
          planData={planData}
          schedule={schedule}
          onToggleComplete={toggleComplete}
          onReset={resetPlan}
        />
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    backgroundColor: '#f3f4f6',
    minHeight: '100vh'
  }
};