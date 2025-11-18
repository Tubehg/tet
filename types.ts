export interface User {
  stt: number;
  ten_nhan_vien: string;
  chuc_vu: string;
  bo_phan: string;
  so_dien_thoai: string | null;
  email: string;
  tai_khoan: string;
  password: string;
  phan_quyen: 'admin' | 'user';
}

export enum TaskStatus {
  Pending = 'Pending',
  Completed = 'Completed'
}

export interface Report {
    id: string;
    notes: string;
    imageUrl?: string;
    completedAt: string;
    inspectionData?: Record<string, string>;
}

export interface TaskTemplate {
  id: number;
  name: string;
  group: string;
  frequency: string;
  inspectionDetails: string;
  formLink: string;
}

export interface Task { // This is now a scheduled instance
  id: string; // Unique ID for this instance, e.g. "1-2024-10-26"
  templateId: number;
  name: string;
  group: string;
  date: Date;
  frequency: string;
  inspectionDetails: string;
  assignees: string[];
  status: TaskStatus;
  reports: Report[];
  formLink: string;
}