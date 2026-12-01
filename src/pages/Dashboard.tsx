import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Clock, Users, FileText, MessageSquare } from 'lucide-react';

const DashboardCard = ({ 
  title, 
  value, 
  icon, 
  color 
}: { 
  title: string; 
  value: string; 
  icon: React.ReactNode; 
  color: string;
}) => {
  return (
    <div className={`card p-6 flex flex-col animate-slide-up ${color}`}>
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-800">{title}</h3>
        <div className={`p-2 rounded-md ${color}`}>
          {icon}
        </div>
      </div>
      <p className="text-2xl sm:text-3xl font-bold">{value}</p>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard 
          title="Total Employees" 
          value="42" 
          icon={<Users size={24} className="text-primary-600" />}
          color="bg-primary-50"
        />
        <DashboardCard 
          title="Active Users" 
          value="38" 
          icon={<Users size={24} className="text-success-500" />}
          color="bg-success-50"
        />
        <DashboardCard 
          title="Documents" 
          value="156" 
          icon={<FileText size={24} className="text-warning-500" />}
          color="bg-warning-50"
        />
        <DashboardCard 
          title="Support Requests" 
          value="12" 
          icon={<MessageSquare size={24} className="text-error-500" />}
          color="bg-error-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-medium text-gray-800">Recent Activities</h3>
            <span className="text-sm text-primary-500">View All</span>
          </div>
          <div className="space-y-4">
            {[
              { user: 'Jane Smith', action: 'added a new document', time: '2 hours ago' },
              { user: 'John Doe', action: 'updated user details', time: '3 hours ago' },
              { user: 'Alice Johnson', action: 'registered as a new user', time: '5 hours ago' },
              { user: 'Bob Williams', action: 'submitted a support request', time: '1 day ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-0">
                <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 flex-shrink-0 mt-1">
                  {activity.user.charAt(0)}
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-medium text-gray-900">{activity.user}</span>{' '}
                    <span className="text-gray-600">{activity.action}</span>
                  </p>
                  <div className="flex items-center mt-1">
                    <Clock size={14} className="text-gray-400 mr-1" />
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-medium text-gray-800">System Status</h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-800">
              All Systems Operational
            </span>
          </div>
          <div className="space-y-4">
            {[
              { name: 'User Management', status: 'Operational', uptime: '99.9%' },
              { name: 'Document Storage', status: 'Operational', uptime: '99.7%' },
              { name: 'Chat System', status: 'Operational', uptime: '99.8%' },
              { name: 'Authentication', status: 'Operational', uptime: '100%' },
            ].map((service, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-gray-700">{service.name}</span>
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-success-400 mr-2"></div>
                  <span className="text-sm text-success-700 mr-2">{service.status}</span>
                  <span className="text-xs text-gray-500">{service.uptime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;