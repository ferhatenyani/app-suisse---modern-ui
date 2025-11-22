import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  FileText,
  Users,
  AlertCircle,
  Settings,
  TrendingUp,
  Calendar
} from 'lucide-react';

interface Notification {
  id: number;
  type: 'report' | 'team' | 'alert' | 'system' | 'success';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
}

export const Notifications: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'report',
      title: 'New Report Available',
      message: 'Q4 Financial Report has been published and is ready for review.',
      time: '5 minutes ago',
      isRead: false,
      priority: 'high'
    },
    {
      id: 2,
      type: 'team',
      title: 'Team Member Added',
      message: 'John Doe has been added to your team with Editor permissions.',
      time: '2 hours ago',
      isRead: false,
      priority: 'medium'
    },
    {
      id: 3,
      type: 'success',
      title: 'Data Refresh Completed',
      message: 'All reports have been successfully updated with the latest data.',
      time: '3 hours ago',
      isRead: true,
      priority: 'low'
    },
    {
      id: 4,
      type: 'alert',
      title: 'Upcoming Maintenance',
      message: 'Scheduled maintenance will occur on Sunday at 2:00 AM EST.',
      time: '5 hours ago',
      isRead: false,
      priority: 'high'
    },
    {
      id: 5,
      type: 'report',
      title: 'Report Shared With You',
      message: 'Sarah Mitchell shared "Sales Dashboard Q3" with you.',
      time: '1 day ago',
      isRead: true,
      priority: 'medium'
    },
    {
      id: 6,
      type: 'system',
      title: 'Performance Update',
      message: 'Your reports are loading 23% faster this month.',
      time: '2 days ago',
      isRead: true,
      priority: 'low'
    },
    {
      id: 7,
      type: 'team',
      title: 'Permission Changed',
      message: 'Your permissions for Marketing Dashboard have been updated to Admin.',
      time: '3 days ago',
      isRead: true,
      priority: 'medium'
    },
    {
      id: 8,
      type: 'alert',
      title: 'Storage Warning',
      message: 'You are using 85% of your storage quota. Consider upgrading your plan.',
      time: '4 days ago',
      isRead: true,
      priority: 'high'
    }
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'report':
        return <FileText size={20} className="text-[#1D4ED8]" />;
      case 'team':
        return <Users size={20} className="text-[#06B6D4]" />;
      case 'alert':
        return <AlertCircle size={20} className="text-[#F59E0B]" />;
      case 'success':
        return <TrendingUp size={20} className="text-[#10B981]" />;
      case 'system':
        return <Settings size={20} className="text-[#64748B]" />;
      default:
        return <Bell size={20} className="text-[#64748B]" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    const configs = {
      high: 'bg-[#FEE2E2] text-[#EF4444] border-[#FECACA]',
      medium: 'bg-[#FEF3C7] text-[#F59E0B] border-[#FDE68A]',
      low: 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0]'
    };
    return configs[priority as keyof typeof configs] || configs.low;
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = filter === 'unread'
    ? notifications.filter(n => !n.isRead)
    : notifications;

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1E2E] flex items-center gap-2 sm:gap-3">
              <Bell className="w-6 h-6 sm:w-8 sm:h-8 text-[#1D4ED8] flex-shrink-0" />
              <span className="truncate">Notifications</span>
            </h1>
            <p className="text-[#64748B] mt-2 text-sm sm:text-base">
              {unreadCount > 0
                ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`
                : 'All caught up! No new notifications'}
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              icon={<CheckCheck size={16} />}
              disabled={unreadCount === 0}
              className="text-xs sm:text-sm"
            >
              <span className="hidden sm:inline">Mark All Read</span>
              <span className="sm:hidden">Mark Read</span>
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1 sm:gap-2 border-b border-[#E5E9F0] overflow-x-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 sm:px-4 py-2 font-semibold text-xs sm:text-sm transition-colors border-b-2 whitespace-nowrap ${
              filter === 'all'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-[#64748B] hover:text-[#1E1E2E]'
            }`}
          >
            <span className="hidden sm:inline">All Notifications ({notifications.length})</span>
            <span className="sm:hidden">All ({notifications.length})</span>
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 sm:px-4 py-2 font-semibold text-xs sm:text-sm transition-colors border-b-2 whitespace-nowrap ${
              filter === 'unread'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-[#64748B] hover:text-[#1E1E2E]'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <Card className="text-center py-16">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F8F9FB] flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-[#94A3B8]" />
            </div>
            <p className="text-[#1E1E2E] text-lg font-semibold mb-2">No notifications</p>
            <p className="text-[#64748B] text-sm">
              {filter === 'unread' ? 'All notifications have been read' : "You're all caught up!"}
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <Card
              key={notification.id}
              className={`transition-all duration-200 ${
                !notification.isRead ? 'border-l-4 border-l-[#1D4ED8] bg-[#F8F9FB]' : ''
              }`}
            >
              <div className="flex gap-3 sm:gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  !notification.isRead ? 'bg-[#DBEAFE]' : 'bg-[#F8F9FB]'
                }`}>
                  {getIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 sm:gap-4 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className={`font-semibold text-sm sm:text-base ${
                          !notification.isRead ? 'text-[#1E1E2E]' : 'text-[#64748B]'
                        }`}>
                          {notification.title}
                        </h3>
                        <span className={`px-1.5 sm:px-2 py-0.5 rounded text-xs font-medium border whitespace-nowrap ${
                          getPriorityBadge(notification.priority)
                        }`}>
                          {notification.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed line-clamp-3">
                        {notification.message}
                      </p>
                    </div>
                    {!notification.isRead && (
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#1D4ED8] flex-shrink-0 mt-1" />
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 pt-3 border-t border-[#E5E9F0]">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#94A3B8]">
                      <Calendar size={12} className="sm:w-3.5 sm:h-3.5" />
                      <span className="truncate">{notification.time}</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {!notification.isRead && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-medium text-[#1D4ED8] hover:bg-[#DBEAFE] rounded-lg transition-colors whitespace-nowrap"
                        >
                          <Check size={12} className="sm:w-3.5 sm:h-3.5" />
                          <span className="hidden sm:inline">Mark Read</span>
                          <span className="sm:hidden">Read</span>
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-medium text-[#EF4444] hover:bg-[#FEE2E2] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Trash2 size={12} className="sm:w-3.5 sm:h-3.5" />
                        <span className="hidden sm:inline">Delete</span>
                        <span className="sm:hidden">Del</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
