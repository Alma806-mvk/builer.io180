import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SparklesIcon,
  PlayCircleIcon,
  PhotoIcon,
  CalendarDaysIcon,
  ArrowTrendingUpIcon,
  ClipboardDocumentListIcon,
  PlusIcon,
  ArrowRightIcon,
  EyeIcon,
  ChartBarIcon,
  BoltIcon,
  ClockIcon,
  UserGroupIcon,
  RocketLaunchIcon,
  FireIcon,
  LightBulbIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";

import { YouTubeChannelPulse } from "../YouTubeStudioWidgets";
import { YouTubeChannel } from "../../services/youtubeService";
import MobileTabHeader from "./MobileTabHeader";
import "../../styles/mobileOptimized.css";

interface StudioHubMobileProps {
  onNavigateToTab: (tab: string) => void;
  userPlan?: string;
  user?: any;
  isActive?: boolean;
}

interface QuickLaunchItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tab: string;
  type: "create" | "intelligence" | "planning";
  isNew?: boolean;
}

interface SmartSuggestion {
  id: string;
  title: string;
  description: string;
  action: string;
  priority: "high" | "medium" | "low";
  icon: React.ReactNode;
  tab: string;
}

interface ProjectStatus {
  id: string;
  title: string;
  type: "content" | "campaign" | "analysis";
  status: "planning" | "in_progress" | "review" | "completed";
  progress: number;
  lastUpdated: string;
  priority: "high" | "medium" | "low";
}

interface ActivityItem {
  id: string;
  type: "generation" | "analysis" | "creation" | "collaboration";
  title: string;
  description: string;
  timestamp: string;
  icon: React.ReactNode;
}

export const StudioHubMobile: React.FC<StudioHubMobileProps> = ({
  onNavigateToTab,
  userPlan = "free",
  user,
  isActive = false,
}) => {
  const [connectedChannel, setConnectedChannel] = useState<YouTubeChannel | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const quickLaunchItems: QuickLaunchItem[] = [
    {
      id: "generator",
      title: "Content Generator",
      description: "Create content instantly",
      icon: <SparklesIcon className="h-6 w-6" />,
      tab: "generator",
      type: "create",
    },
    {
      id: "thumbnails",
      title: "Thumbnails",
      description: "Design eye-catching visuals",
      icon: <PhotoIcon className="h-6 w-6" />,
      tab: "thumbnailMaker",
      type: "create",
    },
    {
      id: "trends",
      title: "Trends Analysis",
      description: "Discover what's trending",
      icon: <ArrowTrendingUpIcon className="h-6 w-6" />,
      tab: "trends",
      type: "intelligence",
    },
    {
      id: "calendar",
      title: "Content Calendar",
      description: "Plan your content",
      icon: <CalendarDaysIcon className="h-6 w-6" />,
      tab: "calendar",
      type: "planning",
    },
  ];

  const smartSuggestions: SmartSuggestion[] = useMemo(() => {
    const time = new Date().getHours();
    const suggestions = [];

    if (time < 12) {
      suggestions.push({
        id: "morning-trends",
        title: "Check Today's Trends",
        description: "See what's trending this morning",
        action: "View Trends",
        priority: "high" as const,
        icon: <ArrowTrendingUpIcon className="h-5 w-5" />,
        tab: "trends",
      });
    }

    if (time >= 9 && time <= 17) {
      suggestions.push({
        id: "content-creation",
        title: "Generate Content",
        description: "Peak creation hours - start generating",
        action: "Create Content",
        priority: "medium" as const,
        icon: <SparklesIcon className="h-5 w-5" />,
        tab: "generator",
      });
    }

    suggestions.push({
      id: "channel-analysis",
      title: "Analyze Performance",
      description: "Review your recent content performance",
      action: "View Analytics",
      priority: "medium" as const,
      icon: <ChartBarIcon className="h-5 w-5" />,
      tab: "channelAnalysis",
    });

    return suggestions;
  }, []);

  const mockProjects: ProjectStatus[] = [
    {
      id: "1",
      title: "Summer Campaign 2024",
      type: "campaign",
      status: "in_progress",
      progress: 75,
      lastUpdated: "2 hours ago",
      priority: "high",
    },
    {
      id: "2",
      title: "Tech Review Series",
      type: "content",
      status: "planning",
      progress: 25,
      lastUpdated: "1 day ago",
      priority: "medium",
    },
    {
      id: "3",
      title: "Competitor Analysis",
      type: "analysis",
      status: "review",
      progress: 90,
      lastUpdated: "3 hours ago",
      priority: "low",
    },
  ];

  const mockActivities: ActivityItem[] = [
    {
      id: "1",
      type: "generation",
      title: "Generated YouTube Script",
      description: "AI created a tech review script",
      timestamp: "5 min ago",
      icon: <SparklesIcon className="h-5 w-5" />,
    },
    {
      id: "2",
      type: "analysis",
      title: "Trends Analysis Complete",
      description: "Weekly trending topics report ready",
      timestamp: "1 hour ago",
      icon: <ArrowTrendingUpIcon className="h-5 w-5" />,
    },
    {
      id: "3",
      type: "creation",
      title: "Thumbnail Created",
      description: "New thumbnail design saved",
      timestamp: "2 hours ago",
      icon: <PhotoIcon className="h-5 w-5" />,
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-red-400 bg-red-500/10 border-red-500/30";
      case "medium": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
      case "low": return "text-green-400 bg-green-500/10 border-green-500/30";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/30";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-green-400 bg-green-500/10";
      case "in_progress": return "text-blue-400 bg-blue-500/10";
      case "review": return "text-yellow-400 bg-yellow-500/10";
      case "planning": return "text-purple-400 bg-purple-500/10";
      default: return "text-slate-400 bg-slate-500/10";
    }
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Welcome Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              Welcome back, {user?.displayName?.split(" ")[0] || "Creator"}! 👋
            </h1>
            <p className="text-slate-400">
              Your creative command center
            </p>
          </div>
        </div>

        {/* 1. Quick Launch & Smart Suggestions */}
        <div className="mobile-section">
          <h2 className="mobile-section-title">🚀 Quick Launch</h2>
          <div className="mobile-grid-2 mb-6">
            {quickLaunchItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigateToTab(item.tab)}
                className="mobile-card-compact text-left touch-target relative overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="p-3 bg-gradient-to-br from-sky-500/20 to-purple-500/20 rounded-xl mb-3 text-sky-400 group-hover:text-sky-300 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-400">{item.description}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Smart Suggestions */}
          <h3 className="mobile-section-subtitle">💡 Smart Suggestions</h3>
          <div className="space-y-3">
            {smartSuggestions.map((suggestion) => (
              <motion.button
                key={suggestion.id}
                onClick={() => onNavigateToTab(suggestion.tab)}
                className="mobile-card-compact w-full text-left touch-target"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-br from-sky-500/20 to-purple-500/20 rounded-lg text-sky-400 flex-shrink-0">
                    {suggestion.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-white text-sm">{suggestion.title}</h4>
                    <p className="text-xs text-slate-400 truncate">{suggestion.description}</p>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <span className={`mobile-status-badge ${getPriorityColor(suggestion.priority)}`}>
                      {suggestion.priority}
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-slate-400" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* 2. Your Channel Pulse */}
        <div className="mobile-section">
          <h2 className="mobile-section-title">📈 Your Channel Pulse</h2>
          <div className="mobile-card">
            <YouTubeChannelPulse 
              connectedChannel={connectedChannel}
              onConnectChannel={() => {}} // Will handle connection in mobile
              isMobile={true}
            />
          </div>
        </div>

        {/* 3. Project Pipeline (Simplified) */}
        <div className="mobile-section">
          <h2 className="mobile-section-title">📋 Project Pipeline</h2>
          <div className="space-y-3">
            {mockProjects.map((project) => (
              <motion.div
                key={project.id}
                className="mobile-card-compact"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-white text-sm">{project.title}</h3>
                  <span className={`mobile-status-badge ${getPriorityColor(project.priority)}`}>
                    {project.priority}
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <span className={`mobile-status-badge ${getStatusColor(project.status)}`}>
                    {project.status.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-slate-400">{project.lastUpdated}</span>
                </div>
                
                <div className="w-full bg-slate-700/50 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-sky-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <div className="text-xs text-slate-400 mt-1 text-right">
                  {project.progress}% complete
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. Activity Feed */}
        <div className="mobile-section mobile-footer-space">
          <h2 className="mobile-section-title">⚡ Recent Activity</h2>
          <div className="space-y-3">
            {mockActivities.map((activity) => (
              <motion.div
                key={activity.id}
                className="mobile-card-compact"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-gradient-to-br from-sky-500/20 to-purple-500/20 rounded-lg text-sky-400 flex-shrink-0">
                    {activity.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-white text-sm">{activity.title}</h4>
                    <p className="text-xs text-slate-400 mb-1">{activity.description}</p>
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="h-3 w-3 text-slate-500" />
                      <span className="text-xs text-slate-500">{activity.timestamp}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudioHubMobile;
