import { USERS } from '../constants';
import { Task, TaskStatus, TaskTemplate } from '../types';

const TCHCQTEmployees = USERS.filter(u => u.bo_phan === 'Phòng TC-HCQT' && u.phan_quyen === 'user').map(u => u.tai_khoan);

export const generateScheduledTasksForMonth = (year: number, month: number, taskTemplates: TaskTemplate[]): Task[] => {
  const tasks: Task[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  taskTemplates.forEach((template) => {
    const createClonedTask = (d: Date): Task => ({
        ...template,
        id: `${template.id}-${d.toISOString().split('T')[0]}`,
        templateId: template.id,
        date: d,
        assignees: [], // Tasks are now unassigned by default
        status: TaskStatus.Pending,
        reports: [],
    });

    const frequency = template.frequency.toLowerCase();

    if (frequency.includes('/ ngày') || frequency.includes('/ngày')) {
      for (let day = 1; day <= daysInMonth; day++) {
        tasks.push(createClonedTask(new Date(year, month, day)));
      }
    } else if (frequency.includes('hàng tuần')) {
      const targetDay = 6; // Saturday
      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        if (date.getDay() === targetDay) {
          tasks.push(createClonedTask(date));
        }
      }
    } else if (frequency.includes('ngày/ lần')) {
        const match = frequency.match(/(\d+)\s*ngày\/\s*lần/);
        if (match && match[1]) {
            const interval = parseInt(match[1], 10);
            if (interval > 0) {
              for (let day = 1; day <= daysInMonth; day += interval) {
                  tasks.push(createClonedTask(new Date(year, month, day)));
              }
            }
        }
    } else if (frequency.startsWith('ngày')) {
      const dayString = frequency.replace(/ngày|hằng tháng/gi, '').trim();
      const days = new Set<number>();
      
      const rangeMatches = dayString.match(/(\d+)\s*-\s*(\d+)/g) || [];
      // FIX: Replaced `forEach` with a `for...of` loop to fix a TypeScript type inference issue where `range` was incorrectly inferred as `never`.
      for (const range of rangeMatches) {
          const [start, end] = range.split('-').map(s => parseInt(s.trim(), 10));
          if (!isNaN(start) && !isNaN(end)) {
              for (let i = start; i <= end; i++) {
                  days.add(i);
              }
          }
      }

      const remainingString = dayString.replace(/(\d+)\s*-\s*(\d+)/g, '');
      const numberMatches = remainingString.match(/\d+/g) || [];
      for (const numStr of numberMatches) {
          const day = parseInt(numStr, 10);
          if (!isNaN(day)) {
              days.add(day);
          }
      }

      Array.from(days).forEach(day => {
          if (day > 0 && day <= daysInMonth) {
              tasks.push(createClonedTask(new Date(year, month, day)));
          }
      });
    }
  });


  return tasks;
};
