'use client';

import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/redux/store';
import StatusSummary from './StatusSummary';
import MemberCard from './MemberCard';
import TaskForm from './TaskForm';
import StatusChart from './StatusChart';
import MemberFilterSort from './MemberFilterSort';
import type { Status } from '@/lib/types';

export default function TeamLeadDashboard() {
  const { users, tasks } = useSelector((state: RootState) => state.team);
  const [statusFilter, setStatusFilter] = useState<Status | 'all'>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const activeTasksCount = useMemo(() => {
    return users.reduce((acc, user) => {
      acc[user.id] = tasks.filter(task => task.assignedTo === user.id && task.progress < 100).length;
      return acc;
    }, {} as Record<string, number>);
  }, [users, tasks]);

  const filteredAndSortedMembers = useMemo(() => {
    let members = [...users];

    if (statusFilter !== 'all') {
      members = members.filter(member => member.status === statusFilter);
    }

    members.sort((a, b) => {
      const tasksA = activeTasksCount[a.id] || 0;
      const tasksB = activeTasksCount[b.id] || 0;
      return sortOrder === 'asc' ? tasksA - tasksB : tasksB - tasksA;
    });

    return members;
  }, [users, statusFilter, sortOrder, activeTasksCount]);

  const handleSortToggle = () => {
    setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
  };

  return (
    <div className="space-y-8">
      <StatusSummary />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Team Members</h2>
            <MemberFilterSort 
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                sortOrder={sortOrder}
                onSortOrderChange={handleSortToggle}
            />
            <div className="grid gap-4 sm:grid-cols-2">
                {filteredAndSortedMembers.map(member => (
                    <MemberCard key={member.id} member={member} activeTasks={activeTasksCount[member.id] || 0} />
                ))}
            </div>
            {filteredAndSortedMembers.length === 0 && (
                <div className="text-center py-10 text-muted-foreground">
                    <p>No members match the current filter.</p>
                </div>
            )}
        </div>
        <div className="space-y-8">
            <StatusChart />
            <TaskForm />
        </div>
      </div>
    </div>
  );
}
