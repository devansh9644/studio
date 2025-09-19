import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { User, Status } from '@/lib/types';

const statusColors: Record<Status, string> = {
  Working: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700',
  Meeting: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700',
  Break: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-700',
  Offline: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600',
};

interface MemberCardProps {
  member: User;
  activeTasks: number;
}

export default function MemberCard({ member, activeTasks }: MemberCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-4 flex items-center gap-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="person portrait" />
          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold text-lg">{member.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <Badge className={`${statusColors[member.status]}`}>{member.status}</Badge>
            <Badge variant="secondary">{activeTasks} active task{activeTasks !== 1 ? 's' : ''}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
