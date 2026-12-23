export type UserRole = 'client' | 'influencer' | 'admin';

export interface UserSession {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  influencerId?: string;
}
