import React from 'react';
import { Task, TaskStatus } from '../types';
import { CheckCircleIcon, ClockIcon } from './icons';

interface TaskCardProps {
  task: Task;
  onSelectTask: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onSelectTask }) => {
  const isCompleted = task.status === TaskStatus.Completed;

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg transition-transform hover:scale-105 ${isCompleted ? 'opacity-60' : ''}`}>
      <div className="p-6">
        <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{task.name}</h3>
             {isCompleted ? (
                <span className="flex-shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    <CheckCircleIcon className="w-4 h-4 mr-1"/>
                    Hoàn thành
                </span>
            ) : (
                 <span className="flex-shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                    <ClockIcon className="w-4 h-4 mr-1"/>
                    Chưa xong
                </span>
            )}
        </div>
        
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          <strong>Tần suất:</strong> {task.frequency}
        </p>
         <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
            Ngày thực hiện: {task.date.toLocaleDateString('vi-VN')}
        </p>
      </div>
      {!isCompleted && (
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 rounded-b-xl">
          <button
            onClick={() => onSelectTask(task)}
            className="w-full px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-colors"
          >
            Báo cáo & Hoàn thành
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
