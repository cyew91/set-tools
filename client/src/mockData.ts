import { Project, Module, TeamMember, ScheduleEntry, Cost } from './types';

export const mockProject: Project = {
  id: 'project-1',
  name: 'E-Commerce Platform',
  description: 'A comprehensive e-commerce platform with user management, product catalog, and payment processing',
  createdAt: new Date().toISOString(),
  status: 'active'
};

export const mockModules: Module[] = [
  {
    id: 'module-1',
    projectId: 'project-1',
    name: 'User Authentication',
    description: 'Login, registration, password reset, and session management',
    status: 'completed',
    progress: 100,
    estimatedHours: 40,
    actualHours: 38,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'module-2',
    projectId: 'project-1',
    name: 'Product Catalog',
    description: 'Product listing, search, filtering, and detailed product pages',
    status: 'in_progress',
    progress: 75,
    estimatedHours: 60,
    actualHours: 45,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'module-3',
    projectId: 'project-1',
    name: 'Shopping Cart',
    description: 'Add to cart, cart management, and checkout process',
    status: 'in_progress',
    progress: 50,
    estimatedHours: 35,
    actualHours: 18,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'module-4',
    projectId: 'project-1',
    name: 'Payment Processing',
    description: 'Integration with payment gateways, transaction handling',
    status: 'pending',
    progress: 0,
    estimatedHours: 50,
    actualHours: 0,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'module-5',
    projectId: 'project-1',
    name: 'Order Management',
    description: 'Order tracking, history, and status updates',
    status: 'pending',
    progress: 0,
    estimatedHours: 30,
    actualHours: 0,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'module-6',
    projectId: 'project-1',
    name: 'Admin Dashboard',
    description: 'Admin panel for managing products, orders, and users',
    status: 'on_hold',
    progress: 25,
    estimatedHours: 80,
    actualHours: 20,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: 'member-1',
    projectId: 'project-1',
    name: 'Sarah Johnson',
    role: 'project_manager',
    email: 'sarah.johnson@company.com',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'member-2',
    projectId: 'project-1',
    name: 'Michael Chen',
    role: 'engineer',
    email: 'michael.chen@company.com',
    createdAt: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'member-3',
    projectId: 'project-1',
    name: 'Emily Rodriguez',
    role: 'engineer',
    email: 'emily.rodriguez@company.com',
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'member-4',
    projectId: 'project-1',
    name: 'David Kim',
    role: 'engineer',
    email: 'david.kim@company.com',
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const mockSchedule: ScheduleEntry[] = [
  {
    id: 'schedule-1',
    projectId: 'project-1',
    moduleId: 'module-2',
    engineerId: 'member-2',
    date: new Date().toISOString().split('T')[0],
    hours: 8,
    createdAt: new Date().toISOString()
  },
  {
    id: 'schedule-2',
    projectId: 'project-1',
    moduleId: 'module-3',
    engineerId: 'member-3',
    date: new Date().toISOString().split('T')[0],
    hours: 6,
    createdAt: new Date().toISOString()
  },
  {
    id: 'schedule-3',
    projectId: 'project-1',
    moduleId: 'module-2',
    engineerId: 'member-2',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hours: 8,
    createdAt: new Date().toISOString()
  },
  {
    id: 'schedule-4',
    projectId: 'project-1',
    moduleId: 'module-3',
    engineerId: 'member-4',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hours: 7,
    createdAt: new Date().toISOString()
  },
  {
    id: 'schedule-5',
    projectId: 'project-1',
    moduleId: 'module-1',
    engineerId: 'member-2',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hours: 8,
    createdAt: new Date().toISOString()
  },
  {
    id: 'schedule-6',
    projectId: 'project-1',
    moduleId: 'module-6',
    engineerId: 'member-3',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hours: 4,
    createdAt: new Date().toISOString()
  },
  {
    id: 'schedule-7',
    projectId: 'project-1',
    moduleId: 'module-4',
    engineerId: 'member-4',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hours: 8,
    createdAt: new Date().toISOString()
  }
];

export const mockCosts: Cost[] = [
  {
    id: 'cost-1',
    projectId: 'project-1',
    moduleId: 'module-1',
    amount: 15200.00,
    description: 'User Authentication Module Development',
    date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'cost-2',
    projectId: 'project-1',
    moduleId: 'module-2',
    amount: 18000.00,
    description: 'Product Catalog Module Development',
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'cost-3',
    projectId: 'project-1',
    moduleId: 'module-3',
    amount: 7200.00,
    description: 'Shopping Cart Module Development',
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'cost-4',
    projectId: 'project-1',
    amount: 5000.00,
    description: 'Project Setup and Infrastructure',
    date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'cost-5',
    projectId: 'project-1',
    moduleId: 'module-6',
    amount: 8000.00,
    description: 'Admin Dashboard Initial Development',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const mockTotalCost = mockCosts.reduce((sum, cost) => sum + cost.amount, 0);

