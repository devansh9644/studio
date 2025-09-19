export type Status = 'Working' | 'Break' | 'Meeting' | 'Offline';

export const ALL_STATUSES: Status[] = ['Working', 'Break', 'Meeting', 'Offline'];

export type User = {
  id: string;
  name: string;
  avatar: string;
  status: Status;
};

export type Task = {
  id: string;
  title: string;
  assignedTo: string; // User ID
  dueDate: string; // ISO string
  progress: number; // 0-100
};

export type Role = 'lead' | 'member';
