export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  status: string;
}

export interface Module {
  id: string;
  projectId: string;
  name: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'on_hold';
  progress: number;
  estimatedHours?: number;
  actualHours?: number;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  projectId: string;
  name: string;
  role: 'project_manager' | 'engineer';
  email: string;
  createdAt: string;
}

export interface ScheduleEntry {
  id: string;
  projectId: string;
  moduleId: string;
  engineerId: string;
  date: string;
  hours: number;
  createdAt: string;
}

export interface Cost {
  id: string;
  projectId: string;
  moduleId?: string;
  amount: number;
  description: string;
  date: string;
  createdAt: string;
}

