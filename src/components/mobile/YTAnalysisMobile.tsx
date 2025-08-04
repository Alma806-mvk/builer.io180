import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  ChartBarIcon,
  EyeIcon,
  ThumbsUpIcon,
  ChatBubbleLeftIcon,
  ShareIcon,
  PlayCircleIcon,
  ClockIcon,
  CalendarDaysIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  UserGroupIcon,
  VideoCameraIcon,
  HashtagIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface VideoMetrics {
  views: string;
  likes: string;
  comments: string;
  shares?: string;
  duration: string;
  publishDate: string;
  engagement: number;
  trend: "up" | "down" | "stable";
}

interface ChannelMetrics {
  subscribers: string;
  totalViews: string;
  videoCount: string;
  avgViews: string;
  joinDate: string;
  engagementRate: number;
}

interface AnalysisResult {
  title: string;
  channel: string;
  thumbnail: string;
  url: string;
  video?: VideoMetrics;
  channel_info?: ChannelMetrics;
  insights: string[];
  tags: string[];
  type: "video" | "channel";
}

interface YTAnalysisMobileProps {
  onAnalyze?: (url: string) => void;
  isAnalyzing?: boolean;
  analysisResult?: AnalysisResult | null;
  error?: string | null;
  recentAnalyses?: AnalysisResult[];
}

export const YTAnalysisMobile: React.FC<YTAnalysisMobileProps> = ({
  onAnalyze,
  isAnalyzing = false,
  analysisResult,
  error,
  recentAnalyses = [],
}) => {
  const [inputUrl, setInputUrl] = useState("");
  const [selectedTab, setSelectedTab] = useState<"video" | "channel">("video");

  const mockAnalysisResult: AnalysisResult = {
    title: "How I Built a Successful YouTube Channel",
    channel: "Creator Academy",
    thumbnail: "https://picsum.photos/400/225?random=1",
    url: "https://youtube.com/watch?v=example",
    type: "video",
    video: {
      views: "1.2M",
      likes: "45K",
      comments: "2.1K",
      shares: "890",
      duration: "12:34",
      publishDate: "3 days ago",
      engagement: 3.8,
      trend: "up",
    },
    insights: [
      "Strong engagement rate of 3.8% indicates high audience interest",
      "Video published during peak hours for maximum visibility",
      "Title includes trending keywords for discovery",
      "Thumbnail uses high contrast and emotional expression",
    ],
    tags: ["youtube", "growth", "strategy", "creator", "tutorial"],
  };

  const canAnalyze = inputUrl.trim().length > 0 && !isAnalyzing;

  const handleAnalyze = () => {
    if (!canAnalyze) return;
    onAnalyze?.(inputUrl);
  };

  const handleInputChange = (value: string) => {
    setInputUrl(value);
    // Auto-detect if it's a video or channel URL
    if (value.includes("/channel/") || value.includes("/c/") || value.includes("/@")) {
      setSelectedTab("channel");
    } else if (value.includes("/watch?v=") || value.includes("youtu.be/")) {
      setSelectedTab("video");
    }
  };

  const formatNumber = (num: string) => {
    // Assume the number is already formatted (e.g., "1.2M", "45K")
    return num;
  };

  const getEngagementColor = (rate: number) => {
    if (rate >= 3) return "text-green-400";
    if (rate >= 2) return "text-yellow-400";
    return "text-red-400";
  };

  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up": return <ArrowTrendingUpIcon className="h-4 w-4 text-green-400" />;
      case "down": return <ArrowTrendingDownIcon className="h-4 w-4 text-red-400" />;
      default: return <div className="w-4 h-4 bg-yellow-400 rounded-full" />;
    }
  };

  const currentResult = analysisResult || (inputUrl ? mockAnalysisResult : null);

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              📊 YouTube Analysis
            </h1>
            <p className="text-slate-400">
              Analyze videos and channels on the go
            </p>
          </div>
        </div>

        {/* Analysis Type Tabs */}
        <div className="mobile-section">
          <div className="mobile-tab-bar">
            <button
              onClick={() => setSelectedTab("video")}
              className={`mobile-tab flex items-center justify-center space-x-2 ${
                selectedTab === "video" ? "mobile-tab-active" : "mobile-tab-inactive"
              }`}
            >
              <PlayCircleIcon className="h-4 w-4" />
              <span>Video</span>
            </button>
            <button
              onClick={() => setSelectedTab("channel")}
              className={`mobile-tab flex items-center justify-center space-x-2 ${
                selectedTab === "channel" ? "mobile-tab-active" : "mobile-tab-inactive"
              }`}
            >
              <VideoCameraIcon className="h-4 w-4" />
              <span>Channel</span>
            </button>
          </div>
        </div>

        {/* URL Input */}
        <div className="mobile-section">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            {selectedTab === "video" ? "YouTube Video URL" : "YouTube Channel URL"}
          </label>
          <div className="space-y-3">
            <input
              type="url"
              value={inputUrl}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={
                selectedTab === "video"
                  ? "https://youtube.com/watch?v=..."
                  : "https://youtube.com/@channelname"
              }
              className="mobile-input"
            />
            <motion.button
              onClick={handleAnalyze}
              disabled={!canAnalyze}
              className={`mobile-button-primary flex items-center justify-center space-x-3 ${
                !canAnalyze ? "opacity-50 cursor-not-allowed" : "hover:shadow-2xl active:scale-95"
              }`}
              whileHover={canAnalyze ? { scale: 1.02 } : {}}
              whileTap={canAnalyze ? { scale: 0.98 } : {}}
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <MagnifyingGlassIcon className="h-5 w-5" />
                  <span>Analyze {selectedTab === "video" ? "Video" : "Channel"}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mobile-section">
            <div className="mobile-card bg-red-500/10 border-red-500/30 text-red-400">
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Analysis Results */}
        {currentResult && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mobile-section"
          >
            <h2 className="mobile-section-title">📈 Analysis Results</h2>

            {/* Video/Channel Header */}
            <div className="mobile-card mb-4">
              <div className="flex items-start space-x-3 mb-4">
                <img
                  src={currentResult.thumbnail}
                  alt={currentResult.title}
                  className="w-20 h-12 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white text-sm mb-1 line-clamp-2">
                    {currentResult.title}
                  </h3>
                  <p className="text-xs text-slate-400">{currentResult.channel}</p>
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            {currentResult.video && (
              <div className="mobile-card mb-4">
                <h4 className="font-medium text-white mb-3">📊 Performance Metrics</h4>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <EyeIcon className="h-4 w-4 text-slate-400" />
                      <span className="text-lg font-bold text-white">
                        {currentResult.video.views}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">Views</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <ThumbsUpIcon className="h-4 w-4 text-slate-400" />
                      <span className="text-lg font-bold text-white">
                        {currentResult.video.likes}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">Likes</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <ChatBubbleLeftIcon className="h-4 w-4 text-slate-400" />
                      <span className="text-lg font-bold text-white">
                        {currentResult.video.comments}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">Comments</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <ClockIcon className="h-4 w-4 text-slate-400" />
                      <span className="text-lg font-bold text-white">
                        {currentResult.video.duration}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">Duration</div>
                  </div>
                </div>

                {/* Engagement Rate */}
                <div className="mobile-card-compact bg-slate-700/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ChartBarIcon className="h-4 w-4 text-slate-400" />
                      <span className="text-sm text-slate-300">Engagement Rate</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`font-bold ${getEngagementColor(currentResult.video.engagement)}`}>
                        {currentResult.video.engagement}%
                      </span>
                      {getTrendIcon(currentResult.video.trend)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Key Insights */}
            <div className="mobile-card mb-4">
              <h4 className="font-medium text-white mb-3">💡 Key Insights</h4>
              <div className="space-y-3">
                {currentResult.insights.map((insight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="mobile-card-compact bg-slate-700/30"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-sky-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">{insight}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tags */}
            {currentResult.tags && currentResult.tags.length > 0 && (
              <div className="mobile-card mb-4">
                <h4 className="font-medium text-white mb-3 flex items-center space-x-2">
                  <HashtagIcon className="h-4 w-4" />
                  <span>Related Tags</span>
                </h4>
                <div className="mobile-scroll-container">
                  <div className="flex space-x-2 pb-2">
                    {currentResult.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="flex-shrink-0 mobile-status-badge bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="mobile-card">
              <h4 className="font-medium text-white mb-3">⚡ Quick Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  className="mobile-button-secondary text-sm py-2 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ShareIcon className="h-4 w-4" />
                  <span>Share Analysis</span>
                </motion.button>
                <motion.button
                  className="mobile-button-secondary text-sm py-2 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ArrowTrendingUpIcon className="h-4 w-4" />
                  <span>Track Progress</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recent Analyses */}
        {recentAnalyses.length > 0 && (
          <div className="mobile-section mobile-footer-space">
            <h2 className="mobile-section-title">🕒 Recent Analyses</h2>
            <div className="space-y-3">
              {recentAnalyses.slice(0, 3).map((analysis, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="mobile-card-compact cursor-pointer hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={analysis.thumbnail}
                      alt={analysis.title}
                      className="w-12 h-8 object-cover rounded flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-white text-sm truncate">
                        {analysis.title}
                      </h4>
                      <p className="text-xs text-slate-400">{analysis.channel}</p>
                    </div>
                    <motion.button
                      className="p-1 bg-slate-700/50 hover:bg-slate-600/50 rounded text-slate-300 hover:text-white transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <EyeIcon className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default YTAnalysisMobile;
