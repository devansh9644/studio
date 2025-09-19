'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/lib/redux/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Briefcase, Coffee, Calendar, Radio } from 'lucide-react';
import type { Status } from '@/lib/types';
import { useMemo } from 'react';

const statusIcons: Record<Status, React.ReactNode> = {
  Working: <Briefcase className="h-6 w-6 text-green-500" />,
  Meeting: <Calendar className="h-6 w-6 text-blue-500" />,
  Break: <Coffee className="h-6 w-6 text-amber-500" />,
  Offline: <Radio className="h-6 w-6 text-gray-500" />,
};

export default function StatusSummary() {
  const users = useSelector((state: RootState) => state.team.users);

  const statusCounts = useMemo(() => {
    return users.reduce((acc, user) => {
      acc[user.status] = (acc[user.status] || 0) + 1;
      return acc;
    }, {} as Record<Status, number>);
  }, [users]);
  
  const totalUsers = users.length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Members</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalUsers}</div>
        </CardContent>
      </Card>
      {(Object.keys(statusIcons) as Status[]).map((status) => (
         <Card key={status}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{status}</CardTitle>
                {statusIcons[status]}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{statusCounts[status] || 0}</div>
            </CardContent>
        </Card>
      ))}
    </div>
  );
}
