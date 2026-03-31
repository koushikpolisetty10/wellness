import { Outlet, Link } from 'react-router-dom';
import { Home, CalendarPlus, Activity, Target, BookOpen, Building } from 'lucide-react';

const Layout = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-indigo-600">ZenCampus</h1>
        </div>
        <nav className="mt-6 flex flex-col space-y-2 px-4">
          <Link to="/" className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 p-2 rounded">
            <Home className="w-5 h-5" /> <span>Dashboard</span>
          </Link>
          <Link to="/checkin" className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 p-2 rounded">
            <CalendarPlus className="w-5 h-5" /> <span>Daily Check-in</span>
          </Link>
          <Link to="/analytics" className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 p-2 rounded">
            <Activity className="w-5 h-5" /> <span>Analytics</span>
          </Link>
          <Link to="/goals" className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 p-2 rounded">
            <Target className="w-5 h-5" /> <span>Goal Setter</span>
          </Link>
          <Link to="/planner" className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 p-2 rounded">
            <BookOpen className="w-5 h-5" /> <span>Study Planner</span>
          </Link>
          
          <hr className="my-4" />
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Admin</div>
          <Link to="/institution" className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 p-2 rounded">
            <Building className="w-5 h-5" /> <span>Institution Portal</span>
          </Link>
        </nav>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
