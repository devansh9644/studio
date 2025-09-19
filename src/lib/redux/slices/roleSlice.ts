import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Role } from '@/lib/types';
import { initialUsers } from '@/lib/data';

interface RoleState {
  currentRole: Role;
  currentUser: string; // User ID
}

const initialState: RoleState = {
  currentRole: 'lead',
  currentUser: initialUsers[0].id,
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    switchRole: (state, action: PayloadAction<Role>) => {
      state.currentRole = action.payload;
    },
    setUser: (state, action: PayloadAction<string>) => {
      state.currentUser = action.payload;
    },
  },
});

export const { switchRole, setUser } = roleSlice.actions;
export default roleSlice.reducer;
