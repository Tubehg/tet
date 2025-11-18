import React, { useState, useMemo } from 'react';
import { User, Task, TaskStatus, Report } from '../types';
import TaskCard from './TaskCard';
import ReportModal from './ReportModal';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface UserViewProps {
  user: User;
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
}

const UserView: React.FC<UserViewProps> = ({ user, tasks, onUpdateTask, currentDate, setCurrentDate }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const changeMonth = (delta: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + delta, 1));
  };

  const myTasks = useMemo(() => {
    return tasks.filter(task => task.assignees.includes(user.tai_khoan))
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [tasks, user.tai_khoan]);

  const tasksByStatus = useMemo(() => {
    const pending = myTasks.filter(task => task.status === TaskStatus.Pending);
    const completed = myTasks.filter(task => task.status === TaskStatus.Completed);

    const groupTasksByDate = (taskList: Task[]) => {
      return taskList.reduce((acc, task) => {
        const dateKey = task.date.toISOString().split('T')[0];
        if (!acc[dateKey]) {
          acc[dateKey] = [];
        }
        acc[dateKey].push(task);
        return acc;
      }, {} as Record<string, Task[]>);
    };

    return {
      pending: Object.entries(groupTasksByDate(pending)),
      completed: Object.entries(groupTasksByDate(completed)),
    };
  }, [myTasks]);
  
  const handleSelectTask = (task: Task) => {
    setSelectedTask(task);
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
  };

  const handleSubmitReport = (report: Omit<Report, 'id' | 'completedAt'>) => {
    if (selectedTask) {
      const newReport: Report = {
        ...report,
        id: new Date().toISOString(),
        completedAt: new Date().toISOString(),
      };
      const updatedTask = {
        ...selectedTask,
        status: TaskStatus.Completed,
        reports: [...selectedTask.reports, newReport],
      };
      onUpdateTask(updatedTask);
      handleCloseModal();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(date);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Công việc của tôi</h1>
            <p className="mt-1 text-gray-600 dark:text-gray-400">Các công việc hàng tháng được giao cho bạn.</p>
        </div>
         <div className="flex items-center space-x-2">
            <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><ChevronLeftIcon className="w-6 h-6" /></button>
            <h2 className="text-xl font-semibold text-center w-48">{new Intl.DateTimeFormat('vi-VN', { month: 'long', year: 'numeric' }).format(currentDate)}</h2>
            <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><ChevronRightIcon className="w-6 h-6" /></button>
        </div>
      </div>
      
      <section>
        <h2 className="text-2xl font-semibold border-b border-gray-200 dark:border-gray-700 pb-2 mb-4">
          Chưa hoàn thành ({myTasks.filter(t => t.status === TaskStatus.Pending).length})
        </h2>
        {tasksByStatus.pending.length > 0 ? (
          <div className="space-y-6">
            {tasksByStatus.pending.map(([date, dailyTasks]) => (
              <div key={date}>
                <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">{formatDate(date)}</h3>
                 <div className="mt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {dailyTasks.map(task => (
                    <TaskCard key={task.id} task={task} onSelectTask={handleSelectTask} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">🎉 Bạn đã hoàn thành tất cả công việc trong tháng này!</p>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold border-b border-gray-200 dark:border-gray-700 pb-2 mb-4">
          Đã hoàn thành ({myTasks.filter(t => t.status === TaskStatus.Completed).length})
        </h2>
        {tasksByStatus.completed.length > 0 ? (
           <div className="space-y-6">
            {tasksByStatus.completed.map(([date, dailyTasks]) => (
              <div key={date}>
                <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">{formatDate(date)}</h3>
                 <div className="mt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {dailyTasks.map(task => (
                    <TaskCard key={task.id} task={task} onSelectTask={() => {}} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">Chưa có công việc nào được hoàn thành trong tháng này.</p>
        )}
      </section>

      {selectedTask && (
        <ReportModal 
          task={selectedTask} 
          onClose={handleCloseModal} 
          onSubmit={handleSubmitReport}
        />
      )}
    </div>
  );
};

export default UserView;