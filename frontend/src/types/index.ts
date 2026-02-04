export interface User {
  id: number;
  username: string;
  fullName: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  ownerId: number;
  ownerName: string;
  categoryId: number;
  categoryName: string;
  supportEmail: string;
  supportPhone: string;
  supportSlack: string;
  slaReactionMinutes: number;
  slaResolutionMinutes: number;
  createdAt: string;
  updatedAt: string | null;
}

export interface ServiceCreateDto {
  name: string;
  description: string;
  categoryId: number;
  supportEmail: string;
  supportPhone: string;
  supportSlack: string;
  slaReactionMinutes: number;
  slaResolutionMinutes: number;
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  serviceId: number;
  serviceName: string;
  authorId: number;
  authorName: string;
  status: TicketStatus;
  createdAt: string;
  resolvedAt: string | null;
}

export type TicketStatus = 'NEW' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface TicketCreateDto {
  title: string;
  description: string;
  serviceId: number;
}

export interface Report {
  from: string;
  to: string;
  totalTickets: number;
  ticketsByService: ServiceTicketCount[];
}

export interface ServiceTicketCount {
  serviceId: number;
  serviceName: string;
  ticketCount: number;
}
