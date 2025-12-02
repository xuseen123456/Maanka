export enum UserType {
  JobSeeker = 'jobseeker',
  Employer = 'employer',
  Admin = 'admin',
  Guest = 'guest'
}

export interface User {
  email: string;
  name: string;
  password?: string;
  type: UserType;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  salary?: string;
  contactPhone?: string;
  postedBy: string; // Email of employer
  postedAt: number;
}

export enum View {
  Login,
  Signup,
  Dashboard
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}