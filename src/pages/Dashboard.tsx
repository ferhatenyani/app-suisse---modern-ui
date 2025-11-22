import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import {
  LayoutGrid,
  TrendingUp,
  TrendingDown,
  Users,
  Activity,
  Clock,
  ArrowRight,
  FileText,
  AlertCircle
} from 'lucide-react';
import { currentUser } from '../data/currentUser';
import { dashboards } from '../data/dashboards';
import { teamMembers } from '../data/teamMembers';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const isOrganization = currentUser.role === 'organization';

  // Mock stats data
  const stats = {
    totalReports: dashboards.length,
    activeUsers: isOrganization ? teamMembers.filter(m => m.status === 'active').length : 1,
    viewsThisMonth: 1247,
    avgLoadTime: '2.3s'
  };

  // Recent activity mock data
  const recentActivity = [
    {
      id: 1,
      type: 'report_created',
      title: 'Q4 Financial Report created',
      user: 'Sarah Mitchell',
      time: '2 hours ago',
      icon: <FileText size={16} className="text-[#1D4ED8]" />
    },
    {
      id: 2,
      type: 'report_viewed',
      title: 'Sales Dashboard viewed by 12 users',
      user: 'System',
      time: '4 hours ago',
      icon: <Activity size={16} className="text-[#06B6D4]" />
    },
    {
      id: 3,
      type: 'team_member',
      title: 'New team member added',
      user: 'Admin',
      time: '1 day ago',
      icon: <Users size={16} className="text-[#10B981]" />
    },
    {
      id: 4,
      type: 'alert',
      title: 'Data refresh completed successfully',
      user: 'System',
      time: '1 day ago',
      icon: <AlertCircle size={16} className="text-[#F59E0B]" />
    }
  ];

  // Quick access reports
  const quickAccessReports = dashboards.slice(0, 3);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1E2E] flex items-center gap-2 sm:gap-3">
          <LayoutGrid className="w-6 h-6 sm:w-8 sm:h-8 text-[#1D4ED8] flex-shrink-0" />
          <span className="truncate">Dashboard</span>
        </h1>
        <p className="text-[#64748B] mt-2 text-sm sm:text-base">
          Welcome back, {currentUser.name.split(' ')[0]}! Here's your overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Reports */}
        <Card className="hover:shadow-elevated transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#DBEAFE] flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#1D4ED8]" />
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <TrendingUp size={14} className="text-[#10B981]" />
              <span className="text-[#10B981] font-semibold">12%</span>
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-[#1E1E2E] mb-1">{stats.totalReports}</p>
          <p className="text-xs sm:text-sm text-[#64748B]">Total Reports</p>
        </Card>

        {/* Active Users */}
        <Card className="hover:shadow-elevated transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#CFFAFE] flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#06B6D4]" />
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <TrendingUp size={14} className="text-[#10B981]" />
              <span className="text-[#10B981] font-semibold">8%</span>
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-[#1E1E2E] mb-1">{stats.activeUsers}</p>
          <p className="text-xs sm:text-sm text-[#64748B]">Active Users</p>
        </Card>

        {/* Views This Month */}
        <Card className="hover:shadow-elevated transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#D1FAE5] flex items-center justify-center flex-shrink-0">
              <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-[#10B981]" />
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <TrendingDown size={14} className="text-[#EF4444]" />
              <span className="text-[#EF4444] font-semibold">3%</span>
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-[#1E1E2E] mb-1">{stats.viewsThisMonth.toLocaleString()}</p>
          <p className="text-xs sm:text-sm text-[#64748B]">Views This Month</p>
        </Card>

        {/* Avg Load Time */}
        <Card className="hover:shadow-elevated transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#FEF3C7] flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#F59E0B]" />
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <TrendingUp size={14} className="text-[#10B981]" />
              <span className="text-[#10B981] font-semibold">15%</span>
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-[#1E1E2E] mb-1">{stats.avgLoadTime}</p>
          <p className="text-xs sm:text-sm text-[#64748B]">Avg Load Time</p>
        </Card>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Access Reports - 2 columns */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1E1E2E]">Quick Access</h2>
              <button
                onClick={() => navigate('/app/reports')}
                className="flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
              >
                View All
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="space-y-4">
              {quickAccessReports.map((report) => (
                <div
                  key={report.id}
                  onClick={() => navigate(`/app/reports/${report.id}`)}
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border border-[#E5E9F0] hover:border-[#1D4ED8] hover:bg-[#F8F9FB] cursor-pointer transition-all duration-200 group"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-[#F8F9FB] to-[#E5E9F0]">
                    <img
                      src={report.thumbnailUrl}
                      alt={report.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm sm:text-base text-[#1E1E2E] group-hover:text-[#1D4ED8] transition-colors truncate">
                      {report.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] truncate">{report.description}</p>
                  </div>
                  <ArrowRight size={18} className="text-[#94A3B8] group-hover:text-[#1D4ED8] transition-colors flex-shrink-0 hidden sm:block" />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Activity - 1 column */}
        <div>
          <Card>
            <h2 className="text-xl font-bold text-[#1E1E2E] mb-6">Recent Activity</h2>
            <div className="space-y-3 sm:space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-2 sm:gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F8F9FB] flex items-center justify-center flex-shrink-0">
                    {activity.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#1E1E2E] line-clamp-2">
                      {activity.title}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5 truncate">
                      {activity.user} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
