const dayOne = {
  id: 'pw-sfqa-day-one', order: 1, date: '2099-01-02', isRestDay: false,
  workouts: [{ id: 'pw-sfqa-workout-one', name: 'Synthetic Strength Session', totalExercises: 1, completedExercises: 0,
    exercises: [{ id: 'pw-sfqa-exercise-one', name: 'Goblet Squat', sets: 3, reps: 10, logs: [] }] }],
};
const dayTwo = { id: 'pw-sfqa-day-two', order: 2, date: '2099-01-03', isRestDay: true, workouts: [] };
export async function loadMemberDashboard() {
  const days = [dayOne, dayTwo];
  return {
    days, foodLogs: [], weighIns: [], summary: { currentDayNumber: 1, totalPlanDays: 2 },
    calendarEvents: [
      { Id: dayOne.id, DayId: dayOne.id, Subject: 'Synthetic Strength Session', StartTime: new Date(2099, 0, 2, 8), EndTime: new Date(2099, 0, 2, 9), IsAllDay: true, CategoryColor: '#2f6f56', StatusLabel: 'Planned' },
      { Id: dayTwo.id, DayId: dayTwo.id, Subject: 'Rest Day', StartTime: new Date(2099, 0, 3, 8), EndTime: new Date(2099, 0, 3, 9), IsAllDay: true, CategoryColor: '#64748b', StatusLabel: 'Recovery' },
    ],
  };
}
export function formatWorkoutShareText(day) { return day?.workouts?.[0]?.name || 'Rest Day'; }
