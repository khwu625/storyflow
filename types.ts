
export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Step {
  number: number;
  title: string;
  description: string;
}

export type UserStatus = 'active' | 'paused' | 'blocked';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  country: string;
  timestamp: string;
  status: UserStatus;
  activeTemplateId?: string;
  youtubeConnected: boolean;
  incomeGenerated: number;
}

export interface StoryTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export type ViewState = 
  | 'LANDING' 
  | 'REGISTER' 
  | 'LOGIN' 
  | 'SUCCESS' 
  | 'HOW_IT_WORKS' 
  | 'ABOUT_US' 
  | 'CONTACT' 
  | 'PRIVACY_POLICY' 
  | 'TERMS_OF_SERVICE' 
  | 'COOKIE_POLICY'
  | 'ADMIN_LOGIN'
  | 'ADMIN_DASHBOARD';
