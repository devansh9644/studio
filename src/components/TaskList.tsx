'use client';

import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateTaskProgress } from '@/lib/redux/slices/teamSlice';
import { RootState } from '@/lib/redux/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Minus, Plus, CheckCircle, ListTodo } from 'lucide-react';
import { format, isPast, differenceInDays } from 'date-fns';

export default function TaskList() {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state: RootState) => state.role);
  const tasks = useSelector((state: RootState) => state.team.tasks);

  const myTasks = useMemo(() => {
    return tasks.filter(task => task.assignedTo === currentUser);
  }, [tasks, currentUser]);

  const handleProgressChange = (taskId: string, currentProgress: number, change: number) => {
    const newProgress = Math.max(0, Math.min(100, currentProgress + change));
    dispatch(updateTaskProgress({ taskId, progress: newProgress }));
  };
  
  const DueDateBadge = ({ dueDate }: { dueDate: string }) => {
    const date = new Date(dueDate);
    const daysDiff = differenceInDays(date, new Date());
    let variant: 'default' | 'destructive' | 'secondary' = 'secondary';
    let text = `Due in ${daysDiff} days`;

    if (isPast(date)) {
        variant = 'destructive';
        text = `Overdue by ${Math.abs(daysDiff)} days`;
    } else if (daysDiff === 0) {
        text = 'Due today';
        variant = 'default'
    } else if (daysDiff === 1) {
        text = 'Due tomorrow';
    }

    return <Badge variant={variant}>{text}</Badge>
  }


  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><ListTodo /> Your Tasks</CardTitle>
        <CardDescription>Manage your assigned tasks and update their progress.</CardDescription>
      </CardHeader>
      <CardContent>
        {myTasks.length === 0 ? (
          <div className="text-center text-muted-foreground py-10">
            <CheckCircle className="mx-auto h-12 w-12" />
            <p className="mt-4">You have no tasks assigned. Great job!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {myTasks.map(task => (
              <div key={task.id} className="p-4 border rounded-lg bg-card-foreground/5 dark:bg-card-foreground/10">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{task.title}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <DueDateBadge dueDate={task.dueDate} />
                        <span>|</span>
                        <span>{format(new Date(task.dueDate), 'PPP')}</span>
                    </div>
                  </div>
                  {task.progress === 100 && <Badge className="bg-accent text-accent-foreground">Completed</Badge>}
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleProgressChange(task.id, task.progress, -10)} disabled={task.progress === 0}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Progress value={task.progress} className="flex-1" />
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleProgressChange(task.id, task.progress, 10)} disabled={task.progress === 100}>
                    <Plus className="h-4 w-4" />
                  </Button>
                  <span className="font-mono text-lg w-12 text-right">{task.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
