
export function generateSchedule(subjects, daysLeft, hoursPerDay) {

  if (!subjects || !Array.isArray(subjects) || subjects.length === 0) {
    console.warn('No subjects provided');
    return [];
  }

  if (daysLeft <= 0 || hoursPerDay <= 0) {
    console.warn('Invalid days or hours');
    return [];
  }

  const totalWorkUnits = subjects.reduce((sum, sub) => 
    sum + (sub.difficulty * sub.topicsRemaining), 0
  );

  if (totalWorkUnits === 0) {
    console.warn('No work to schedule');
    return [];
  }

  const schedule = [];
  
  let remainingWork = subjects.map(sub => ({
    id: sub.id,
    name: sub.name,
    difficulty: sub.difficulty,
    topicsRemaining: sub.topicsRemaining,
    workRemaining: sub.difficulty * sub.topicsRemaining
  }));

  for (let day = 0; day < daysLeft; day++) {
    const dayPlan = [];
    let hoursAllocatedToday = 0;

    const totalRemainingWork = remainingWork.reduce(
      (sum, sub) => sum + sub.workRemaining, 
      0
    );

    if (totalRemainingWork === 0) {
      break;
    }

    const sortedSubjects = [...remainingWork]
      .filter(sub => sub.workRemaining > 0)
      .sort((a, b) => {
        const priorityA = a.difficulty * a.topicsRemaining;
        const priorityB = b.difficulty * b.topicsRemaining;
        return priorityB - priorityA;
      });

    for (const subject of sortedSubjects) {
      if (hoursAllocatedToday >= hoursPerDay) {
        break;
      }

      const proportionalHours = (subject.workRemaining / totalRemainingWork) * hoursPerDay;
      
      const hoursForSubject = Math.max(
        0.5, 
        Math.min(
          proportionalHours,
          hoursPerDay - hoursAllocatedToday,
          subject.workRemaining
        )
      );

      
      const topicsCovered = hoursForSubject / subject.difficulty;

      
      dayPlan.push({
        subjectId: subject.id,
        name: subject.name,
        hours: parseFloat(hoursForSubject.toFixed(1)),
        topicsCovered: parseFloat(topicsCovered.toFixed(1)),
        completed: false
      });

      hoursAllocatedToday += hoursForSubject;

      const subjectIndex = remainingWork.findIndex(s => s.id === subject.id);
      if (subjectIndex !== -1) {
        remainingWork[subjectIndex].workRemaining -= hoursForSubject;
        remainingWork[subjectIndex].topicsRemaining -= topicsCovered;
        
        if (remainingWork[subjectIndex].workRemaining < 0.1) {
          remainingWork[subjectIndex].workRemaining = 0;
        }
        if (remainingWork[subjectIndex].topicsRemaining < 0.1) {
          remainingWork[subjectIndex].topicsRemaining = 0;
        }
      }
    }

    if (dayPlan.length > 0) {
      schedule.push(dayPlan);
    }
  }

  return schedule;
}


export function calculateScheduleStats(schedule) {
  if (!schedule || schedule.length === 0) {
    return {
      totalDays: 0,
      totalTasks: 0,
      totalHours: 0,
      averageHoursPerDay: 0,
      subjectsCount: 0
    };
  }

  const allTasks = schedule.flat();
  const totalHours = allTasks.reduce((sum, task) => sum + task.hours, 0);
  const uniqueSubjects = new Set(allTasks.map(task => task.subjectId));

  return {
    totalDays: schedule.length,
    totalTasks: allTasks.length,
    totalHours: parseFloat(totalHours.toFixed(1)),
    averageHoursPerDay: parseFloat((totalHours / schedule.length).toFixed(1)),
    subjectsCount: uniqueSubjects.size,
    completedTasks: allTasks.filter(t => t.completed).length,
    completionPercentage: parseFloat(
      ((allTasks.filter(t => t.completed).length / allTasks.length) * 100).toFixed(1)
    )
  };
}

export function recalculateSchedule(originalSubjects, completedTasks, daysLeft, hoursPerDay) {
  const subjectsWithProgress = originalSubjects.map(subject => {
    const completedForSubject = completedTasks
      .filter(task => task.subjectId === subject.id)
      .reduce((sum, task) => sum + task.topicsCovered, 0);
    
    return {
      ...subject,
      topicsRemaining: Math.max(0, subject.topicsRemaining - completedForSubject)
    };
  });

  const activeSubjects = subjectsWithProgress.filter(s => s.topicsRemaining > 0);

  if (activeSubjects.length === 0) {
    return [];
  }

  return generateSchedule(activeSubjects, daysLeft, hoursPerDay);
}


export function validateScheduleInputs(subjects, daysLeft, hoursPerDay) {
  const errors = [];

  if (!subjects || subjects.length === 0) {
    errors.push('At least one subject is required');
  }

  if (subjects) {
    subjects.forEach((subject, index) => {
      if (!subject.name || subject.name.trim() === '') {
        errors.push(`Subject ${index + 1} must have a name`);
      }
      if (subject.difficulty < 1 || subject.difficulty > 5) {
        errors.push(`Subject ${index + 1} difficulty must be between 1 and 5`);
      }
      if (subject.topicsRemaining <= 0) {
        errors.push(`Subject ${index + 1} must have at least 1 topic`);
      }
    });
  }

  if (daysLeft <= 0) {
    errors.push('Days until exam must be greater than 0');
  }

  if (hoursPerDay <= 0) {
    errors.push('Study hours per day must be greater than 0');
  }

  if (hoursPerDay > 24) {
    errors.push('Study hours per day cannot exceed 24');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

export function exportScheduleToText(schedule, planData) {
  let text = `STUDY PLAN\n`;
  text += `Generated: ${new Date().toLocaleDateString()}\n`;
  text += `Exam Date: ${new Date(planData.examDate).toLocaleDateString()}\n`;
  text += `Daily Goal: ${planData.hoursPerDay} hours\n`;
  text += `\n${'='.repeat(50)}\n\n`;

  schedule.forEach((day, dayIndex) => {
    text += `DAY ${dayIndex + 1}\n`;
    text += `${'-'.repeat(50)}\n`;
    
    day.forEach(task => {
      const status = task.completed ? '[✓]' : '[ ]';
      text += `${status} ${task.name}: ${task.hours}h (~${task.topicsCovered} topics)\n`;
    });
    
    const dayTotal = day.reduce((sum, task) => sum + task.hours, 0);
    text += `Total: ${dayTotal.toFixed(1)} hours\n\n`;
  });

  return text;
}