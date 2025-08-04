import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusCircleIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  EyeIcon,
  Bars3Icon,
  Squares2X2Icon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  platform: "youtube" | "instagram" | "tiktok" | "twitter" | "linkedin" | "facebook";
  color: string;
  content?: string;
  status: "draft" | "scheduled" | "published" | "failed";
  mediaFiles?: string[];
}

interface CalendarMobileProps {
  events?: CalendarEvent[];
  onEventCreate?: (event: Omit<CalendarEvent, "id">) => void;
  onEventUpdate?: (event: CalendarEvent) => void;
  onEventDelete?: (eventId: string) => void;
  onNavigateToDesktop?: () => void;
}

export const CalendarMobile: React.FC<CalendarMobileProps> = ({
  events = [],
  onEventCreate,
  onEventUpdate,
  onEventDelete,
  onNavigateToDesktop,
}) => {
  const [viewMode, setViewMode] = useState<"agenda" | "grid">("agenda");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCreateModal, setShowCreateModal] = useState(false);

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  const mockEvents: CalendarEvent[] = events.length > 0 ? events : [
    {
      id: "1",
      title: "Morning Vlog Upload",
      description: "Daily morning routine video",
      date: todayStr,
      time: "09:00",
      platform: "youtube",
      color: "#ef4444",
      status: "scheduled",
      content: "Good morning everyone! Today's routine...",
    },
    {
      id: "2",
      title: "Instagram Stories",
      description: "Behind the scenes content",
      date: todayStr,
      time: "14:30",
      platform: "instagram",
      color: "#ec4899",
      status: "draft",
    },
    {
      id: "3",
      title: "TikTok Trend Video",
      description: "Participate in #MorningRoutine trend",
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
      time: "16:00",
      platform: "tiktok",
      color: "#000000",
      status: "draft",
    },
    {
      id: "4",
      title: "LinkedIn Article",
      description: "Tips for content creators",
      date: new Date(Date.now() + 172800000).toISOString().split('T')[0], // Day after tomorrow
      time: "10:00",
      platform: "linkedin",
      color: "#0077b5",
      status: "scheduled",
    },
  ];

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "youtube": return "📺";
      case "instagram": return "📸";
      case "tiktok": return "🎵";
      case "twitter": return "🐦";
      case "linkedin": return "💼";
      case "facebook": return "👥";
      default: return "🌐";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published": return "text-green-400 bg-green-500/10 border-green-500/30";
      case "scheduled": return "text-blue-400 bg-blue-500/10 border-blue-500/30";
      case "draft": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
      case "failed": return "text-red-400 bg-red-500/10 border-red-500/30";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/30";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published": return <CheckCircleIcon className="h-3 w-3" />;
      case "scheduled": return <ClockIcon className="h-3 w-3" />;
      case "draft": return <PencilIcon className="h-3 w-3" />;
      case "failed": return <ExclamationTriangleIcon className="h-3 w-3" />;
      default: return <ClockIcon className="h-3 w-3" />;
    }
  };

  // Get today's events
  const todaysEvents = useMemo(() => {
    return mockEvents.filter(event => event.date === todayStr)
      .sort((a, b) => (a.time || "").localeCompare(b.time || ""));
  }, [mockEvents, todayStr]);

  // Get upcoming events (next 7 days)
  const upcomingEvents = useMemo(() => {
    const next7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() + i + 1);
      return date.toISOString().split('T')[0];
    });

    return mockEvents.filter(event => next7Days.includes(event.date))
      .sort((a, b) => {
        const dateCompare = a.date.localeCompare(b.date);
        if (dateCompare !== 0) return dateCompare;
        return (a.time || "").localeCompare(b.time || "");
      });
  }, [mockEvents]);

  const formatTime = (time?: string) => {
    if (!time) return "";
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) {
      return "Today";
    } else if (dateStr === tomorrow.toISOString().split('T')[0]) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              📅 Content Calendar
            </h1>
            <p className="text-slate-400">
              Your publishing schedule at a glance
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="mobile-section">
          <div className="mobile-tab-bar">
            <button
              onClick={() => setViewMode("agenda")}
              className={`mobile-tab flex items-center justify-center space-x-2 ${
                viewMode === "agenda" ? "mobile-tab-active" : "mobile-tab-inactive"
              }`}
            >
              <Bars3Icon className="h-4 w-4" />
              <span>Agenda</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`mobile-tab flex items-center justify-center space-x-2 ${
                viewMode === "grid" ? "mobile-tab-active" : "mobile-tab-inactive"
              }`}
            >
              <Squares2X2Icon className="h-4 w-4" />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mobile-section">
          <div className="grid grid-cols-3 gap-4">
            <div className="mobile-card-compact text-center">
              <div className="text-2xl font-bold text-sky-400 mb-1">
                {todaysEvents.length}
              </div>
              <div className="text-xs text-slate-400">Today</div>
            </div>
            <div className="mobile-card-compact text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">
                {upcomingEvents.length}
              </div>
              <div className="text-xs text-slate-400">Upcoming</div>
            </div>
            <div className="mobile-card-compact text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">
                {mockEvents.filter(e => e.status === "published").length}
              </div>
              <div className="text-xs text-slate-400">Published</div>
            </div>
          </div>
        </div>

        {viewMode === "agenda" ? (
          <>
            {/* Today's Schedule */}
            <div className="mobile-section">
              <div className="flex items-center justify-between mb-4">
                <h2 className="mobile-section-title">🕒 Today's Schedule</h2>
                <motion.button
                  onClick={() => setShowCreateModal(true)}
                  className="p-2 bg-sky-600/20 hover:bg-sky-500/30 rounded-lg text-sky-400 hover:text-sky-300 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Add new event"
                >
                  <PlusCircleIcon className="h-4 w-4" />
                </motion.button>
              </div>

              {todaysEvents.length > 0 ? (
                <div className="space-y-3">
                  {todaysEvents.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="mobile-card-compact"
                    >
                      <div className="flex items-start space-x-3">
                        {/* Time */}
                        <div className="flex-shrink-0 text-center">
                          <div className="text-sm font-medium text-white">
                            {formatTime(event.time)}
                          </div>
                          <div className="text-xs text-slate-400">
                            {event.time ? "" : "All day"}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-lg">{getPlatformIcon(event.platform)}</span>
                            <h3 className="font-medium text-white text-sm truncate">
                              {event.title}
                            </h3>
                          </div>
                          
                          {event.description && (
                            <p className="text-xs text-slate-400 mb-2 line-clamp-2">
                              {event.description}
                            </p>
                          )}

                          <div className="flex items-center space-x-2">
                            <span className={`mobile-status-badge ${getStatusColor(event.status)} flex items-center space-x-1`}>
                              {getStatusIcon(event.status)}
                              <span className="capitalize">{event.status}</span>
                            </span>
                            <span className="text-xs text-slate-500 capitalize">
                              {event.platform}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex-shrink-0">
                          <motion.button
                            className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            title="View details"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="mobile-card text-center py-8">
                  <CalendarDaysIcon className="h-12 w-12 text-slate-500 mx-auto mb-3" />
                  <p className="text-slate-400 mb-4">No events scheduled for today</p>
                  <motion.button
                    onClick={() => setShowCreateModal(true)}
                    className="mobile-button-secondary text-sm py-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Schedule First Event
                  </motion.button>
                </div>
              )}
            </div>

            {/* Upcoming Events */}
            <div className="mobile-section mobile-footer-space">
              <h2 className="mobile-section-title">📌 Coming Up</h2>
              
              {upcomingEvents.length > 0 ? (
                <div className="space-y-3">
                  {upcomingEvents.slice(0, 5).map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="mobile-card-compact"
                    >
                      <div className="flex items-center space-x-3">
                        {/* Date */}
                        <div className="flex-shrink-0 text-center min-w-[60px]">
                          <div className="text-xs font-medium text-slate-300">
                            {formatDate(event.date)}
                          </div>
                          <div className="text-xs text-slate-500">
                            {formatTime(event.time)}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-sm">{getPlatformIcon(event.platform)}</span>
                            <h3 className="font-medium text-white text-sm truncate">
                              {event.title}
                            </h3>
                          </div>
                          <span className={`mobile-status-badge ${getStatusColor(event.status)} text-xs`}>
                            {event.status}
                          </span>
                        </div>

                        {/* Arrow */}
                        <ArrowRightIcon className="h-4 w-4 text-slate-500 flex-shrink-0" />
                      </div>
                    </motion.div>
                  ))}
                  
                  {upcomingEvents.length > 5 && (
                    <div className="text-center">
                      <button className="text-sm text-sky-400 hover:text-sky-300 transition-colors">
                        View {upcomingEvents.length - 5} more events
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mobile-card text-center py-6">
                  <p className="text-slate-400">No upcoming events</p>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Grid View - Simplified Monthly Calendar */
          <div className="mobile-section mobile-footer-space">
            <div className="mobile-card">
              <div className="text-center py-8">
                <Squares2X2Icon className="h-12 w-12 text-slate-500 mx-auto mb-3" />
                <p className="text-slate-400 mb-4">Grid view coming soon!</p>
                <p className="text-xs text-slate-500">
                  For now, enjoy the agenda view optimized for mobile
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarMobile;
