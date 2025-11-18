import React, { useState, useCallback, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { USERS, INITIAL_TASK_TEMPLATES } from './constants';
import { User, Task, TaskTemplate } from './types';
import { generateScheduledTasksForMonth } from './utils/taskScheduler';

function App() {
  const [users, setUsers] = useState<User[]>(USERS);
  const [taskTemplates, setTaskTemplates] = useState<TaskTemplate[]>(INITIAL_TASK_TEMPLATES);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
        const savedTasksJSON = localStorage.getItem('app_tasks');
        if (savedTasksJSON) {
            const parsedTasks = JSON.parse(savedTasksJSON);
            // Convert date strings back to Date objects
            return parsedTasks.map((task: Omit<Task, 'date'> & { date: string }) => ({
                ...task,
                date: new Date(task.date),
            }));
        }
    } catch (error) {
        console.error("Failed to load or parse tasks from localStorage:", error);
    }
    // If localStorage is empty or fails, generate for the initial month.
    return generateScheduledTasksForMonth(currentDate.getFullYear(), currentDate.getMonth(), INITIAL_TASK_TEMPLATES);
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    try {
        localStorage.setItem('app_tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error("Failed to save tasks to localStorage:", error);
    }
  }, [tasks]);

  // Generate tasks for the current month IF they don't exist yet
  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Check if tasks for the currently viewed month already exist in our state
    const tasksForCurrentMonthExist = tasks.some(task => 
        task.date.getFullYear() === year && task.date.getMonth() === month
    );

    if (!tasksForCurrentMonthExist) {
        const newMonthTasks = generateScheduledTasksForMonth(year, month, taskTemplates);
        // Add the newly generated tasks to the existing state without removing tasks from other months
        setTasks(prevTasks => [...prevTasks, ...newMonthTasks]);
    }
  }, [currentDate, taskTemplates]);


  const handleLogin = useCallback((username: string, password: string): boolean => {
    const user = users.find(u => u.tai_khoan === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  }, [users]);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const handleUpdateTask = useCallback((updatedTask: Task) => {
    setTasks(prevTasks =>
      prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task))
    );
  }, []);

  const handleBulkUpdateTasks = useCallback((updatedTasks: Task[]) => {
    setTasks(prevTasks => {
        const updatedTasksMap = new Map(updatedTasks.map(t => [t.id, t]));
        return prevTasks.map(task => updatedTasksMap.get(task.id) || task);
    });
  }, []);

  const handleResetTasks = useCallback(() => {
    if (confirm('Bạn có chắc muốn reset tất cả công việc trong tháng này về trạng thái ban đầu? Thao tác này sẽ xoá các phân công đã có.')) {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // Regenerate tasks for the current month
        const newTasksForCurrentMonth = generateScheduledTasksForMonth(year, month, taskTemplates);

        setTasks(prevTasks => {
            // Keep tasks from other months
            const tasksFromOtherMonths = prevTasks.filter(task =>
                !(task.date.getFullYear() === year && task.date.getMonth() === month)
            );
            // Combine them with the newly generated tasks for the current month
            return [...tasksFromOtherMonths, ...newTasksForCurrentMonth];
        });
    }
  }, [currentDate, taskTemplates]);

  const handleUpdateUser = useCallback((updatedUser: User) => {
      setUsers(prevUsers => prevUsers.map(u => u.stt === updatedUser.stt ? updatedUser : u));
  }, []);

  const handleCreateUser = useCallback((newUser: Omit<User, 'stt'>) => {
    setUsers(prevUsers => {
        const newStt = Math.max(...prevUsers.map(u => u.stt)) + 1;
        return [...prevUsers, { ...newUser, stt: newStt }];
    });
  }, []);

  const handleCreateTaskTemplate = useCallback((newTemplateData: Omit<TaskTemplate, 'id'>) => {
    setTaskTemplates(prev => {
        const newId = Math.max(0, ...prev.map(t => t.id)) + 1;
        const newTemplate: TaskTemplate = { ...newTemplateData, id: newId };
        return [...prev, newTemplate];
    });
  }, []);

  const handleUpdateTaskTemplate = useCallback((updatedTemplate: TaskTemplate) => {
    setTaskTemplates(prev => prev.map(t => t.id === updatedTemplate.id ? updatedTemplate : t));
  }, []);

  const handleDeleteTaskTemplate = useCallback((templateId: number) => {
      if (confirm('Bạn có chắc muốn xoá mẫu công việc này? Các công việc đã tạo trong tháng sẽ không bị ảnh hưởng cho tới khi reset.')) {
        setTaskTemplates(prev => prev.filter(t => t.id !== templateId));
      }
  }, []);


  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Dashboard
      user={currentUser}
      users={users}
      tasks={tasks}
      taskTemplates={taskTemplates}
      currentDate={currentDate}
      onLogout={handleLogout}
      onUpdateTask={handleUpdateTask}
      onResetTasks={handleResetTasks}
      onUpdateUser={handleUpdateUser}
      onCreateUser={handleCreateUser}
      onBulkUpdateTasks={handleBulkUpdateTasks}
      setCurrentDate={setCurrentDate}
      onCreateTaskTemplate={handleCreateTaskTemplate}
      onUpdateTaskTemplate={handleUpdateTaskTemplate}
      onDeleteTaskTemplate={handleDeleteTaskTemplate}
    />
  );
}

export default App;