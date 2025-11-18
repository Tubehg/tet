import React from 'react';
import { User } from '../types';
import { EditIcon, PlusIcon } from './icons';

interface UserManagementProps {
  users: User[];
  onEditUser: (user: User) => void;
  onAddUser: () => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, onEditUser, onAddUser }) => {
  return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Quản lý tài khoản nhân viên</h2>
            <button 
                onClick={onAddUser}
                className="flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-colors"
            >
                <PlusIcon className="w-5 h-5 mr-2" />
                Thêm người dùng mới
            </button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                <th scope="col" className="px-6 py-3">Tên nhân viên</th>
                <th scope="col" className="px-6 py-3">Tài khoản</th>
                <th scope="col" className="px-6 py-3">Chức vụ</th>
                <th scope="col" className="px-6 py-3">Hành động</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                <tr key={user.stt} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{user.ten_nhan_vien}</td>
                    <td className="px-6 py-4">{user.tai_khoan}</td>
                    <td className="px-6 py-4">{user.chuc_vu}</td>
                    <td className="px-6 py-4">
                    <button onClick={() => onEditUser(user)} className="flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
                        <EditIcon className="w-4 h-4 mr-1" />
                        Sửa
                    </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
  );
};

export default UserManagement;