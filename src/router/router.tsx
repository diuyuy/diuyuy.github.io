import { createHashRouter } from 'react-router';
import HomePage from '../app/HomePage';

export const router = createHashRouter([
  {
    path: '/',
    element: <HomePage />,
  },
]);
