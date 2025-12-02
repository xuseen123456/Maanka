import { User, Job, UserType } from '../types';

const USERS_KEY = 'maanka_users';
const JOBS_KEY = 'maanka_jobs';
const CURRENT_USER_KEY = 'maanka_current_user';

// Initialize with some mock data if empty
const initStorage = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    const mockUsers: User[] = [
      { name: 'Admin User', email: 'admin@maanka.com', password: 'password', type: UserType.Admin },
      { name: 'Demo Employer', email: 'employer@maanka.com', password: 'password', type: UserType.Employer },
      { name: 'Demo Seeker', email: 'seeker@maanka.com', password: 'password', type: UserType.JobSeeker },
      { name: 'Cabdiraxmaan', email: 'cabdiraxmaan1234com@gmail.com', password: 'password', type: UserType.Employer },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(mockUsers));
  }

  if (!localStorage.getItem(JOBS_KEY)) {
    const mockJobs: Job[] = [
      {
        id: '1',
        title: 'Senior React Developer',
        company: 'Tech Somaliland',
        description: 'We are looking for an experienced React developer to lead our frontend team.',
        location: 'Hargeisa',
        salary: '$1200 - $1800',
        contactPhone: '771909054',
        postedBy: 'employer@maanka.com',
        postedAt: Date.now()
      }
    ];
    localStorage.setItem(JOBS_KEY, JSON.stringify(mockJobs));
  }
};

initStorage();

export const storageService = {
  getUsers: (): User[] => {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },

  addUser: (user: User): boolean => {
    const users = storageService.getUsers();
    if (users.find(u => u.email === user.email)) {
      return false; // User exists
    }
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  },

  login: (email: string, pass: string): User | null => {
    const users = storageService.getUsers();
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
      const safeUser = { ...user };
      delete safeUser.password;
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
      return safeUser;
    }
    return null;
  },

  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    return stored ? JSON.parse(stored) : null;
  },

  getJobs: (): Job[] => {
    return JSON.parse(localStorage.getItem(JOBS_KEY) || '[]');
  },

  addJob: (job: Job) => {
    const jobs = storageService.getJobs();
    jobs.unshift(job); // Add to top
    localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
  }
};