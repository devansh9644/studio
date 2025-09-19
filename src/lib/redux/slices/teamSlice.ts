import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User, Task, Status } from '@/lib/types';
import { initialUsers, initialTasks } from '@/lib/data';

interface TeamState {
  users: User[];
  tasks: Task[];
}

const initialState: TeamState = {
  users: initialUsers,
  tasks: initialTasks,
};

const teamSlice = createSlice({
  name: 'team',
  initialState,
  reducers: {
    updateStatus: (state, action: PayloadAction<{ userId: string; status: Status }>) => {
      const user = state.users.find(u => u.id === action.payload.userId);
      if (user) {
        user.status = action.payload.status;
      }
    },
    addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'progress'>>) => {
      const newTask: Task = {
        ...action.payload,
        id: `task-${Date.now()}`,
        progress: 0,
      };
      state.tasks.push(newTask);
    },
    updateTaskProgress: (state, action: PayloadAction<{ taskId: string; progress: number }>) => {
      const task = state.tasks.find(t => t.id === action.payload.taskId);
      if (task) {
        task.progress = Math.max(0, Math.min(100, action.payload.progress));
      }
    },
  },
});

export const { updateStatus, addTask, updateTaskProgress } = teamSlice.actions;
export default teamSlice.reducer;
