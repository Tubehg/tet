import React from 'react';
import { User, Task, TaskTemplate } from '../types';
import Header from './Header';
import AdminView from './AdminView';
import UserView from './UserView';

interface DashboardProps {
  user: User;
  users: User[];
  tasks: Task[];
  taskTemplates: TaskTemplate[];
  currentDate: Date;
  onLogout: () => void;
  onUpdateTask: (task: Task) => void;
  onResetTasks: () => void;
  onUpdateUser: (user: User) => void;
  onCreateUser: (user: Omit<User, 'stt'>) => void;
  onBulkUpdateTasks: (tasks: Task[]) => void;
  setCurrentDate: (date: Date) => void;
  onCreateTaskTemplate: (template: Omit<TaskTemplate, 'id'>) => void;
  onUpdateTaskTemplate: (template: TaskTemplate) => void;
  onDeleteTaskTemplate: (id: number) => void;
}

const Dashboard: React.FC<DashboardProps> = (props) => {
  const { user, users, tasks, onLogout, onUpdateTask, onResetTasks, onUpdateUser, onCreateUser, onBulkUpdateTasks, currentDate, setCurrentDate, taskTemplates, onCreateTaskTemplate, onUpdateTaskTemplate, onDeleteTaskTemplate } = props;
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Header user={user} onLogout={onLogout} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {user.phan_quyen === 'admin' ? (
          <AdminView 
            tasks={tasks} 
            users={users}
            taskTemplates={taskTemplates}
            onResetTasks={onResetTasks}
            onUpdateUser={onUpdateUser}
            onCreateUser={onCreateUser}
            onBulkUpdateTasks={onBulkUpdateTasks}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            onCreateTaskTemplate={onCreateTaskTemplate}
            onUpdateTaskTemplate={onUpdateTaskTemplate}
            onDeleteTaskTemplate={onDeleteTaskTemplate}
          />
        ) : (
          <UserView 
            user={user} 
            tasks={tasks} 
            onUpdateTask={onUpdateTask}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
