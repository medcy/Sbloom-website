import { redirect } from 'react-router';

export function loader() {
  throw redirect('/client/dashboard');
}

export default function ClientIndexRedirect() {
  return null;
}
