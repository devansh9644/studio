'use client';

import { useDispatch, useSelector } from 'react-redux';
import { updateStatus } from '@/lib/redux/slices/teamSlice';
import { RootState } from '@/lib/redux/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Coffee, Calendar, Radio } from 'lucide-react';
import type { Status } from '@/lib/types';

const statusOptions: { name: Status; icon: React.ReactNode }[] = [
  { name: 'Working', icon: <Briefcase /> },
  { name: 'Meeting', icon: <Calendar /> },
  { name: 'Break', icon: <Coffee /> },
  { name: 'Offline', icon: <Radio /> },
];

export default function StatusSelector() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.role.currentUser);
  const user = useSelector((state: RootState) => state.team.users.find(u => u.id === currentUser));
  const currentStatus = user?.status;

  const handleStatusUpdate = (status: Status) => {
    dispatch(updateStatus({ userId: currentUser, status }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update Your Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statusOptions.map(option => (
            <Button
              key={option.name}
              variant={currentStatus === option.name ? 'default' : 'outline'}
              onClick={() => handleStatusUpdate(option.name)}
              className="flex flex-col h-24 md:h-28 items-center justify-center gap-2 transition-all duration-300"
            >
              {option.icon}
              <span className="text-sm font-medium">{option.name}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
