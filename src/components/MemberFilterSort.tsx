'use client';

import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Filter, SortAsc, SortDesc } from 'lucide-react';
import type { Status } from '@/lib/types';
import { ALL_STATUSES } from '@/lib/types';

interface MemberFilterSortProps {
  statusFilter: Status | 'all';
  onStatusFilterChange: (status: Status | 'all') => void;
  sortOrder: 'asc' | 'desc';
  onSortOrderChange: () => void;
}

export default function MemberFilterSort({
  statusFilter,
  onStatusFilterChange,
  sortOrder,
  onSortOrderChange,
}: MemberFilterSortProps) {
  return (
    <div className="flex items-center gap-4 my-4">
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {ALL_STATUSES.map(status => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={onSortOrderChange}>
          {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
          <span className="sr-only">Toggle sort order by active tasks</span>
        </Button>
        <span className="text-sm text-muted-foreground">Sort by active tasks</span>
      </div>
    </div>
  );
}
