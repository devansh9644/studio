# **App Name**: Team Pulse

## Core Features:

- Role Switching: Toggle between Team Lead and Team Member modes to enable different functionalities. The current role and user are tracked in the Redux state.
- Team Member Status Monitoring: As a Team Lead, view a list of all members with their current status badges: Working, Break, Meeting, Offline, and view a summary of the team status.
- Assign Tasks to Members: As a Team Lead, use a task form to assign tasks to team members, specifying task title and due date, and storing this in the Redux state.
- Status Update: As a Team Member, update your status using buttons for Working, Break, Meeting, and Offline, updating the global state.
- Task List: As a Team Member, view a list of assigned tasks with title, due date, progress bar, and the ability to increment/decrement progress in steps of 10%.
- Automated Reset Tool: Automatically reset a user’s status to Offline after 10 minutes of inactivity.  This uses a timer to track inactivity.

## Style Guidelines:

- Primary color: Teal (#008080) to evoke a sense of professionalism and calm.
- Background color: Light gray (#F0F0F0) for a clean and modern look.
- Accent color: Light Orange (#FFB347) for task highlight
- Body and headline font: 'Inter', a grotesque-style sans-serif, will be used for a modern, neutral feel.
- Use clear, simple icons to represent different statuses and actions, ensuring ease of understanding.
- Employ a card-based layout for displaying team members and tasks, promoting modularity and easy content scanning.
- Subtle transitions and animations will be used when updating statuses or task progress to provide visual feedback.