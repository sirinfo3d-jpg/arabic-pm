export type ProjectStatus = 'not_started' | 'in_progress' | 'completed' | 'cancelled';

export interface TeamMember {
  id: string;
  name: string;
  specialization: string;
  phone: string;
}

export interface PricingTask {
  id: string;
  name: string;
  price: number;
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  clientPhone: string;
  startDate: string;
  dueDate: string;
  status: ProjectStatus;
  driveLink: string;
  notes: string;
  pricingType: 'fixed' | 'tasks';
  fixedPrice: number;
  tasks: PricingTask[];
  teamMemberIds: string[];
  createdAt: string;
}
