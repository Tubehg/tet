import React, { useMemo } from 'react';
import { Task, TaskStatus, User } from '../types';
import { ChevronLeftIcon, ChevronRightIcon, CheckCircleIcon, ClockIcon, DownloadIcon } from './icons';
import { exportTasksToExcel } from '../utils/exportToExcel';

interface TaskCalendarProps {
  tasks: Task[];
  users: User[];
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  onResetTasks: () => void;
  onDayClick: (date: Date) => void;
}

const TaskCalendar: React.FC<TaskCalendarProps> = ({ tasks, users, currentDate, setCurrentDate, onResetTasks, onDayClick }) => {
  const userMap = useMemo(() => {
    return users.reduce((acc, user) => {
      acc[user.tai_khoan] = user.ten_nhan_vien;
      return acc;
    }, {} as Record<string, string>);
  }, [users]);

  const { year, month } = {
    year: currentDate.getFullYear(),
    month: currentDate.getMonth(),
  };

  const calendarGrid = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push({ key: `pad-${i}`, isEmpty: true });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push({
        key: date.toISOString().split('T')[0],
        date,
        dayNumber: day,
        tasks: tasks.filter(t => t.date.toISOString().split('T')[0] === date.toISOString().split('T')[0]),
      });
    }
    return days;
  }, [year, month, tasks]);

  const changeMonth = (delta: number) => {
    setCurrentDate(new Date(year, month + delta, 1));
  };

  const handleExport = () => {
    exportTasksToExcel(tasks, users, currentDate);
  };

  const weekDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <div className="flex items-center space-x-2">
            <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><ChevronLeftIcon className="w-6 h-6" /></button>
            <h2 className="text-xl font-semibold text-center w-48">{new Intl.DateTimeFormat('vi-VN', { month: 'long', year: 'numeric' }).format(currentDate)}</h2>
            <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><ChevronRightIcon className="w-6 h-6" /></button>
        </div>
        <div className="flex items-center space-x-3">
             <button 
                onClick={handleExport}
                className="flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition-colors"
            >
                <DownloadIcon className="w-5 h-5 mr-2" />
                Tải xuống Excel
            </button>
            <button 
                onClick={onResetTasks}
                className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-75 transition-colors"
            >
                Reset công việc
            </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weekDays.map(day => (
          <div key={day} className="text-center font-bold text-sm text-gray-500 dark:text-gray-400 py-2">{day}</div>
        ))}

        {calendarGrid.map(day => (
          <div
            key={day.key}
            className={`h-40 border border-gray-200 dark:border-gray-700 rounded-lg p-2 flex flex-col overflow-hidden transition-colors ${day.isEmpty ? 'bg-gray-50 dark:bg-gray-800/50' : 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/50'}`}
            onClick={() => !day.isEmpty && onDayClick(day.date)}
          >
            {!day.isEmpty && (
              <>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{day.dayNumber}</span>
                <div className="mt-1 space-y-1 overflow-y-auto pr-1">
                  {day.tasks?.map(task => (
                    <div key={task.id} className="text-xs p-1 rounded-md bg-blue-50 dark:bg-blue-900/50">
                      <p className="font-semibold text-blue-800 dark:text-blue-200 truncate">{task.name}</p>
                      <p className="text-gray-600 dark:text-gray-400 truncate">
                        {task.assignees.map(a => userMap[a]).join(', ') || 'Chưa giao'}
                      </p>
                      {task.status === TaskStatus.Completed ? 
                        <CheckCircleIcon className="w-4 h-4 text-green-500 mt-0.5" /> : 
                        <ClockIcon className="w-4 h-4 text-yellow-500 mt-0.5" />}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskCalendar;