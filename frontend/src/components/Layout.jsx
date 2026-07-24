import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { UNIVERSITY_FULL_NAME, UNIVERSITY_SHORT_NAME } from '../utils/helpers';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted">
          <p>CampusShelf — campus resource exchange for {UNIVERSITY_SHORT_NAME} students</p>
          <p className="text-xs text-muted mt-1">{UNIVERSITY_FULL_NAME}</p>
        </div>
      </footer>
    </div>
  );
}
