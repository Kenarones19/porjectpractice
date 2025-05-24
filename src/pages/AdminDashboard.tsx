import React from 'react';
import { Users, Award, Calendar, GraduationCap, UserPlus, Settings } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const menuItems = [
    { icon: <Users className="w-6 h-6" />, title: 'Alumni Directory', count: '2,150' },
    { icon: <Award className="w-6 h-6" />, title: 'Achievements', count: '342' },
    { icon: <Calendar className="w-6 h-6" />, title: 'Events', count: '12' },
    { icon: <GraduationCap className="w-6 h-6" />, title: 'Batches', count: '15' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-full w-64 bg-primary-800 text-white">
        <div className="p-6">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <GraduationCap className="w-6 h-6" />
            SIIT SHS ALUMNI
          </h1>
        </div>
        <nav className="mt-6">
          <div className="px-4 space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className="flex items-center gap-3 w-full p-3 text-left rounded-lg hover:bg-primary-700 transition-colors"
              >
                {item.icon}
                <span>{item.title}</span>
              </button>
            ))}
            <button className="flex items-center gap-3 w-full p-3 text-left rounded-lg hover:bg-primary-700 transition-colors">
              <UserPlus className="w-6 h-6" />
              <span>Add Alumni</span>
            </button>
            <button className="flex items-center gap-3 w-full p-3 text-left rounded-lg hover:bg-primary-700 transition-colors">
              <Settings className="w-6 h-6" />
              <span>Settings</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main content */}
      <main className="ml-64 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
          <p className="text-gray-600">Welcome to the SIIT SHS Alumni Admin Dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {menuItems.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div className="text-primary-600">{item.icon}</div>
                <span className="text-2xl font-bold text-gray-800">{item.count}</span>
              </div>
              <h3 className="mt-2 text-gray-600">{item.title}</h3>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
              <UserPlus className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-gray-800">New Alumni Added</p>
                <p className="text-sm text-gray-500">Juan Dela Cruz - Batch 2023</p>
              </div>
              <span className="ml-auto text-sm text-gray-500">2 hours ago</span>
            </div>
            <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-gray-800">New Event Created</p>
                <p className="text-sm text-gray-500">Alumni Homecoming 2025</p>
              </div>
              <span className="ml-auto text-sm text-gray-500">5 hours ago</span>
            </div>
            <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
              <Award className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-gray-800">Achievement Added</p>
                <p className="text-sm text-gray-500">Maria Santos - Excellence Award</p>
              </div>
              <span className="ml-auto text-sm text-gray-500">1 day ago</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;