import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import Prescriptions from './pages/Prescriptions';
import MedicalRecords from './pages/MedicalRecords';
import Admin from './pages/Admin';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <Home />
  },
  {
    name: 'Login',
    path: '/login',
    element: <Login />
  },
  {
    name: 'Register',
    path: '/register',
    element: <Register />
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    element: <Dashboard />
  },
  {
    name: 'Appointments',
    path: '/appointments',
    element: <Appointments />
  },
  {
    name: 'Prescriptions',
    path: '/prescriptions',
    element: <Prescriptions />
  },
  {
    name: 'Medical Records',
    path: '/records',
    element: <MedicalRecords />
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <Admin />
  }
];

export default routes;
