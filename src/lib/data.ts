import type { User, Task } from './types';

export const initialUsers: User[] = [
  { id: 'user-1', name: 'Alex Doe', avatar: 'https://picsum.photos/seed/user1/100/100', status: 'Working' },
  { id: 'user-2', name: 'Jane Smith', avatar: 'https://picsum.photos/seed/user2/100/100', status: 'Meeting' },
  { id: 'user-3', name: 'Samuel Green', avatar: 'https://picsum.photos/seed/user3/100/100', status: 'Break' },
  { id: 'user-4', name: 'Maria Garcia', avatar: 'https://picsum.photos/seed/user4/100/100', status: 'Working' },
  { id: 'user-5', name: 'Chen Wei', avatar: 'https://picsum.photos/seed/user5/100/100', status: 'Offline' },
];

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Develop new homepage layout',
    assignedTo: 'user-1',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    progress: 40,
  },
  {
    id: 'task-2',
    title: 'Fix login authentication bug',
    assignedTo: 'user-1',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    progress: 90,
  },
  {
    id: 'task-3',
    title: 'Prepare Q3 presentation slides',
    assignedTo: 'user-2',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    progress: 20,
  },
  {
    id: 'task-4',
    title: 'Review user feedback from survey',
    assignedTo: 'user-4',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    progress: 70,
  },
  {
    id: 'task-5',
    title: 'Onboard new marketing intern',
    assignedTo: 'user-3',
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    progress: 10,
  },
];
