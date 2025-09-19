'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/lib/redux/store';
import Header from './Header';
import TeamLeadDashboard from './TeamLeadDashboard';
import TeamMemberDashboard from './TeamMemberDashboard';
import { useInactivityTimer } from '@/lib/hooks/useInactivityTimer';
import { updateStatus } from '@/lib/redux/slices/teamSlice';
import { useCallback } from 'react';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { currentRole, currentUser } = useSelector((state: RootState) => state.role);
  
  const handleInactive = useCallback(() => {
    // Only set to offline if not already offline to prevent unnecessary re-renders
    const user = (store.getState() as RootState).team.users.find(u => u.id === currentUser);
    if (user && user.status !== 'Offline') {
      dispatch(updateStatus({ userId: currentUser, status: 'Offline' }));
    }
  }, [dispatch, currentUser]);

  useInactivityTimer(handleInactive, 600000); // 10 minutes

  return (
    <div className="flex flex-col">
      <Header />
      <div className="container mx-auto p-4 md:p-8">
        {currentRole === 'lead' ? <TeamLeadDashboard /> : <TeamMemberDashboard />}
      </div>
    </div>
  );
}
