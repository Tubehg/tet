import React, { useState, useEffect, useMemo } from 'react';
import { Task, User, TaskStatus } from '../types';
import { CheckCircleIcon, ClockIcon } from './icons';

interface DayTasksModalProps {
  date: Date;
  tasks: Task[];
  users: User[];
  onClose: () => void;
  onSave: (updatedTasks: Task[]) => void;
}

const DayTasksModal: React.FC<DayTasksModalProps> = ({ date, tasks, users, onClose, onSave }) => {
  const [taskAssignments, setTaskAssignments] = useState<Record<string, string[]>>({});
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const initialAssignments = tasks.reduce((acc, task) => {
      acc[task.id] = task.assignees;
      return acc;
    }, {} as Record<string, string[]>);
    setTaskAssignments(initialAssignments);
  }, [tasks]);

  const frequencyFilters = [
    { key: 'all', label: 'Tất cả' },
    { key: 'Hàng ngày', label: 'Hàng ngày' },
    { key: 'Hàng tuần', label: 'Hàng tuần' },
    { key: 'Hàng tháng', label: 'Hàng tháng' },
  ];

  const filteredTasks = useMemo(() => {
      if (activeFilter === 'all') {
          return tasks;
      }
      return tasks.filter(task => task.group === activeFilter);
  }, [tasks, activeFilter]);

  const handleAssignmentChange = (taskId: string, assigneeId: string, isChecked: boolean) => {
    setTaskAssignments(prev => {
      const currentAssignees = prev[taskId] || [];
      if (isChecked) {
        // Add assignee if not already present
        return { ...prev, [taskId]: [...new Set([...currentAssignees, assigneeId])] };
      } else {
        // Remove assignee
        return { ...prev, [taskId]: currentAssignees.filter(id => id !== assigneeId) };
      }
    });
  };

  const handleSaveChanges = () => {
    const updatedTasks = tasks.map(task => ({
      ...task,
      assignees: taskAssignments[task.id] || task.assignees,
    }));
    onSave(updatedTasks);
    onClose();
  };
  
  const formatDate = (date: Date) => new Intl.DateTimeFormat('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(date);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl flex flex-col transform transition-all" 
        style={{maxHeight: '90vh'}}
        onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Công việc ngày {formatDate(date)}</h2>
        </div>

        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
            <div className="flex items-center space-x-2 flex-wrap gap-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Lọc theo nhóm:</span>
                {frequencyFilters.map(filter => (
                    <button 
                        key={filter.key}
                        onClick={() => setActiveFilter(filter.key)}
                        className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
                            activeFilter === filter.key 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500'
                        }`}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>

        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
          {filteredTasks.length > 0 ? (
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400 sticky top-0">
                    <tr>
                        <th className="px-4 py-2">Công việc</th>
                        <th className="px-4 py-2">Trạng thái</th>
                        <th className="px-4 py-2">Phân công</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredTasks.sort((a,b) => a.name.localeCompare(b.name)).map(task => (
                        <tr key={task.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                            <td className="px-4 py-2 font-medium text-gray-900 dark:text-white">{task.name}</td>
                            <td className="px-4 py-2">
                               {task.status === TaskStatus.Completed ? (
                                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full dark:bg-green-900 dark:text-green-300">
                                        <CheckCircleIcon className="w-3 h-3 mr-1" /> Hoàn thành
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-yellow-800 bg-yellow-100 rounded-full dark:bg-yellow-900 dark:text-yellow-300">
                                        <ClockIcon className="w-3 h-3 mr-1" /> Chưa xong
                                    </span>
                                )}
                            </td>
                            <td className="px-4 py-2 align-top">
                                <div className="max-h-36 overflow-y-auto space-y-1 p-1 border dark:border-gray-600 rounded-md bg-white dark:bg-gray-700/50">
                                  {users.map(user => (
                                    <label 
                                      key={user.tai_khoan} 
                                      className={`flex items-center space-x-2 text-sm p-1.5 rounded ${
                                        task.status === TaskStatus.Completed 
                                        ? 'cursor-not-allowed text-gray-500 dark:text-gray-400' 
                                        : 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600'
                                      }`}>
                                        <input
                                            type="checkbox"
                                            value={user.tai_khoan}
                                            checked={(taskAssignments[task.id] || []).includes(user.tai_khoan)}
                                            onChange={(e) => handleAssignmentChange(task.id, user.tai_khoan, e.target.checked)}
                                            disabled={task.status === TaskStatus.Completed}
                                            className="rounded border-gray-300 dark:border-gray-500 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-offset-0 focus:ring-blue-200 focus:ring-opacity-50 disabled:bg-gray-200 dark:disabled:bg-gray-500"
                                        />
                                        <span className="truncate">{user.ten_nhan_vien}</span>
                                    </label>
                                  ))}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400">Không có công việc nào khớp với bộ lọc cho ngày này.</p>
          )}
        </div>
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 flex justify-end space-x-3 rounded-b-lg flex-shrink-0">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-500">Hủy</button>
          <button type="button" onClick={handleSaveChanges} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Lưu thay đổi</button>
        </div>
      </div>
    </div>
  );
};

export default DayTasksModal;