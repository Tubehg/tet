import React, { useState, useMemo } from 'react';
import { Task, TaskStatus, User, TaskTemplate } from '../types';
import { CalendarIcon, UsersIcon, ClipboardListIcon } from './icons';
import TaskCalendar from './TaskCalendar';
import UserManagement from './UserManagement';
import DayTasksModal from './DayTasksModal';
import UserFormModal from './UserFormModal';
import TaskTemplateManagement from './TaskTemplateManagement';
import TaskTemplateFormModal from './TaskTemplateFormModal';

interface AdminViewProps {
  tasks: Task[];
  users: User[];
  taskTemplates: TaskTemplate[];
  currentDate: Date;
  onResetTasks: () => void;
  onUpdateUser: (user: User) => void;
  onCreateUser: (user: Omit<User, 'stt'>) => void;
  onBulkUpdateTasks: (tasks: Task[]) => void;
  setCurrentDate: (date: Date) => void;
  onCreateTaskTemplate: (template: Omit<TaskTemplate, 'id'>) => void;
  onUpdateTaskTemplate: (template: TaskTemplate) => void;
  onDeleteTaskTemplate: (id: number) => void;
}

const AdminView: React.FC<AdminViewProps> = (props) => {
  const { tasks, users, onResetTasks, onUpdateUser, onCreateUser, onBulkUpdateTasks, currentDate, setCurrentDate, taskTemplates, onCreateTaskTemplate, onUpdateTaskTemplate, onDeleteTaskTemplate } = props;
    
  const [activeTab, setActiveTab] = useState<'calendar' | 'users' | 'templates'>('calendar');
  const [isDayModalOpen, setDayModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isUserModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isTemplateModalOpen, setTemplateModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<TaskTemplate | null>(null);

  const taskSummary = useMemo(() => {
    const completed = tasks.filter(t => t.status === TaskStatus.Completed).length;
    const pending = tasks.length - completed;
    return { completed, pending, total: tasks.length };
  }, [tasks]);

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setDayModalOpen(true);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setUserModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserModalOpen(true);
  };

  const handleSaveUser = (user: User | Omit<User, 'stt'>) => {
    if ('stt' in user) {
      onUpdateUser(user);
    } else {
      onCreateUser(user);
    }
    setUserModalOpen(false);
  };

  const handleAddTaskTemplate = () => {
    setEditingTemplate(null);
    setTemplateModalOpen(true);
  };

  const handleEditTaskTemplate = (template: TaskTemplate) => {
    setEditingTemplate(template);
    setTemplateModalOpen(true);
  };
  
  const handleSaveTaskTemplate = (templateData: TaskTemplate | Omit<TaskTemplate, 'id'>) => {
    if ('id' in templateData) {
        onUpdateTaskTemplate(templateData);
    } else {
        onCreateTaskTemplate(templateData);
    }
    setTemplateModalOpen(false);
  };

  const selectedDateTasks = useMemo(() => {
    if (!selectedDate) return [];
    const dateStr = selectedDate.toISOString().split('T')[0];
    return tasks.filter(t => t.date.toISOString().split('T')[0] === dateStr);
  }, [selectedDate, tasks]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Trang quản trị</h1>
      </div>

      <div>
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('calendar')}
              className={`${
                activeTab === 'calendar'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-500'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <CalendarIcon className="w-5 h-5 mr-2" />
              Lịch công việc
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-500'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <UsersIcon className="w-5 h-5 mr-2" />
              Quản lý tài khoản
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`${
                activeTab === 'templates'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-500'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <ClipboardListIcon className="w-5 h-5 mr-2" />
              Quản lý công việc
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'calendar' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                  <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">Tổng CV tháng này</h3>
                  <p className="mt-2 text-4xl font-bold text-blue-600">{taskSummary.total}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                  <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">Đã hoàn thành</h3>
                  <p className="mt-2 text-4xl font-bold text-green-600">{taskSummary.completed}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                  <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">Chưa hoàn thành</h3>
                  <p className="mt-2 text-4xl font-bold text-yellow-600">{taskSummary.pending}</p>
              </div>
          </div>
          <TaskCalendar 
              tasks={tasks} 
              users={users}
              currentDate={currentDate} 
              setCurrentDate={setCurrentDate} 
              onResetTasks={onResetTasks}
              onDayClick={handleDayClick}
          />
        </>
      )}

      {activeTab === 'users' && (
        <UserManagement 
            users={users} 
            onEditUser={handleEditUser}
            onAddUser={handleAddUser}
        />
      )}
      
      {activeTab === 'templates' && (
        <TaskTemplateManagement
            templates={taskTemplates}
            onEditTemplate={handleEditTaskTemplate}
            onAddTemplate={handleAddTaskTemplate}
            onDeleteTemplate={onDeleteTaskTemplate}
        />
      )}

      {isDayModalOpen && selectedDate && (
        <DayTasksModal
            date={selectedDate}
            tasks={selectedDateTasks}
            users={users.filter(u => u.bo_phan === 'Phòng TC-HCQT')}
            onClose={() => setDayModalOpen(false)}
            onSave={onBulkUpdateTasks}
        />
      )}

      {isUserModalOpen && (
          <UserFormModal
            user={editingUser}
            onClose={() => setUserModalOpen(false)}
            onSave={handleSaveUser}
          />
      )}

      {isTemplateModalOpen && (
          <TaskTemplateFormModal
            template={editingTemplate}
            onClose={() => setTemplateModalOpen(false)}
            onSave={handleSaveTaskTemplate}
          />
      )}
    </div>
  );
};

export default AdminView;
