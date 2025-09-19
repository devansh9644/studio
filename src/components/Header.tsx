'use client';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/redux/store';
import { switchRole, setUser } from '@/lib/redux/slices/roleSlice';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ThemeToggle } from './ThemeToggle';
import { Briefcase } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { Role } from '@/lib/types';

export default function Header() {
  const dispatch = useDispatch();
  const { currentRole, currentUser } = useSelector((state: RootState) => state.role);
  const users = useSelector((state: RootState) => state.team.users);

  const handleRoleChange = (checked: boolean) => {
    dispatch(switchRole(checked ? 'member' : 'lead'));
  };
  
  const handleUserChange = (userId: string) => {
    dispatch(setUser(userId));
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <Briefcase className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Team Pulse</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="user-select" className="text-sm font-medium">Viewing as</Label>
            <Select onValueChange={handleUserChange} defaultValue={currentUser}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a user" />
              </SelectTrigger>
              <SelectContent>
                {users.map(user => (
                  <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Label htmlFor="role-switch" className={currentRole === 'lead' ? 'text-primary font-semibold' : ''}>
              Lead
            </Label>
            <Switch
              id="role-switch"
              checked={currentRole === 'member'}
              onCheckedChange={handleRoleChange}
              aria-label="Role switch"
            />
            <Label htmlFor="role-switch" className={currentRole === 'member' ? 'text-primary font-semibold' : ''}>
              Member
            </Label>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
