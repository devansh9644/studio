import StatusSelector from './StatusSelector';
import TaskList from './TaskList';

export default function TeamMemberDashboard() {
  return (
    <div className="max-w-4xl mx-auto">
      <StatusSelector />
      <TaskList />
    </div>
  );
}
