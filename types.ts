
export enum UserRole {
  ATHLETE = 'ATHLETE',
  COACH = 'COACH',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  specialty?: string; // e.g., "100m Sprint", "Long Jump"
}

export interface CheckIn {
  id: string;
  userId: string;
  userName: string;
  timestamp: number;
  content: string; // Athlete's training summary
  feeling: string; // e.g., "Great", "Tired", "Injured"
  coachComment?: string;
  aiAnalysis?: string;
  location?: {
    lat: number;
    lng: number;
  };
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  content: string;
  timestamp: number;
}
