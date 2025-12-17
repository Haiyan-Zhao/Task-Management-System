export const calculatePriorityStats = (assignments) => {
  const assignmentArray = Object.values(assignments);
  const priorityStats = {};

  for (let i = 0; i < assignmentArray.length; i++) {
    const priority = assignmentArray[i].priority;
    if (!priorityStats[priority]) {
      priorityStats[priority] = 0;
    }
    priorityStats[priority]++;
  }

  const total = assignmentArray.length;
  return Object.keys(priorityStats).map(key => ({
    name: key,
    value: priorityStats[key],
    percentage: ((priorityStats[key] / total) * 100).toFixed(1)
  }));
};


export const calculateCourseStats = (assignments) => {
  const assignmentArray = Object.values(assignments);
  const courseStats = {};

  for (let i = 0; i < assignmentArray.length; i++) {
    const course = assignmentArray[i].course;
    if (!courseStats[course]) {
      courseStats[course] = 0;
    }
    courseStats[course]++;
  }

  const total = assignmentArray.length;
  return Object.keys(courseStats).map(key => ({
    name: key,
    count: courseStats[key],
    percentage: ((courseStats[key] / total) * 100).toFixed(1)
  }));
};



export const calculateCompletionStats = (assignments) => {
  const assignmentArray = Object.values(assignments);

  let completed = 0;
  for (let i = 0; i < assignmentArray.length; i++) {
    if (assignmentArray[i].completed) {
      completed++;
    }
  };

  const pending = assignmentArray.length - completed;
  const total = assignmentArray.length;

  return [
    {
      name: 'Completed',
      value: completed,
      percentage: ((completed / total) * 100).toFixed(1)
    },
    {
      name: 'Pending',
      value: pending,
      percentage: ((pending / total) * 100).toFixed(1)
    }
  ];
};


export const calculateCompletionRate = (assignments) => {
  const assignmentArray = Object.values(assignments);

  let completed = 0;
  for (let i = 0; i < assignmentArray.length; i++) {
    if (assignmentArray[i].completed) {
      completed++;
    }
  }

  return assignmentArray.length ? ((completed / assignmentArray.length) * 100).toFixed(1) : 0;
};