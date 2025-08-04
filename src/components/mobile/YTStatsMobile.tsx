import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  ChartBarIcon,
  EyeIcon,
  UserGroupIcon,
  VideoCameraIcon,
  ClockIcon,
  CalendarDaysIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  PlayCircleIcon,
  ShareIcon,
  BookmarkIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface ChannelStats {
  name: string;
  handle: string;
  avatar: string;
  subscribers: string;
  totalViews: string;
  videoCount: string;
  joinDate: string;
  avgViewsPerVideo: string;
  subscriberGrowth: number;
  viewGrowth: number;
  engagementRate: number;
  uploadFrequency: string;
  topCategories: string[];
}

interface RecentVideo {
  title: string;
  views: string;
  uploadDate: string;
  duration: string;
  thumbnail: string;
}

interface StatsResult {
  channel: ChannelStats;
  recentVideos: RecentVideo[];
  insights: string[];
  competitorComparison?: {
    rank: number;
    category: string;
    percentile: number;
  };
}

interface YTStatsMobileProps {
  onAnalyze?: (url: string) => void;
  isAnalyzing?: boolean;
  statsResult?: StatsResult | null;
  error?: string | null;
  recentSearches?: string[];
}

export const YTStatsMobile: React.FC<YTStatsMobileProps> = ({
  onAnalyze,
  isAnalyzing = false,
  statsResult,
  error,
  recentSearches = [],
}) => {
  const [inputUrl, setInputUrl] = useState("");
  const [selectedMetric, setSelectedMetric] = useState<"overview" | "growth" | "videos">("overview");

  const mockStatsResult: StatsResult = {
    channel: {
      name: "Tech Creator",
      handle: "@techcreator",
      avatar: "https://picsum.photos/100/100?random=1",
      subscribers: "1.2M",
      totalViews: "45.7M",
      videoCount: "324",
      joinDate: "Mar 2020",
      avgViewsPerVideo: "141K",
      subscriberGrowth: 12.5,
      viewGrowth: 8.3,
      engagementRate: 4.2,
      uploadFrequency: "2-3 times/week",
      topCategories: ["Technology", "Reviews", "Tutorials"],
    },
    recentVideos: [
      {
        title: "iPhone 15 Pro Max Review",
        views: "2.1M",
        uploadDate: "2 days ago",
        duration: "15:32",
        thumbnail: "https://picsum.photos/200/112?random=2",
      },
      {
        title: "Best Budget Smartphones 2024",
        views: "890K",
        uploadDate: "1 week ago",
        duration: "12:45",
        thumbnail: "https://picsum.photos/200/112?random=3",
      },
      {
        title: "AI Tools Every Creator Needs",
        views: "1.5M",
        uploadDate: "2 weeks ago",
        duration: "18:20",
        thumbnail: "https://picsum.photos/200/112?random=4",
      },
    ],
    insights: [
      "Channel shows strong consistent growth with 12.5% subscriber increase",
      "Above-average engagement rate indicates loyal audience",
      "Regular upload schedule maintains audience interest",
      "Tech review content performs exceptionally well",
    ],
    competitorComparison: {
      rank: 15,
      category: "Technology",
      percentile: 95,
    },
  };

  const canAnalyze = inputUrl.trim().length > 0 && !isAnalyzing;

  const handleAnalyze = () => {
    if (!canAnalyze) return;
    onAnalyze?.(inputUrl);
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return "text-green-400";
    if (growth < 0) return "text-red-400";
    return "text-slate-400";
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <ArrowTrendingUpIcon className="h-4 w-4 text-green-400" />;
    if (growth < 0) return <ArrowTrendingDownIcon className="h-4 w-4 text-red-400" />;
    return <div className="w-4 h-4 bg-slate-400 rounded-full" />;
  };

  const formatDuration = (duration: string) => {
    return duration;
  };

  const currentResult = statsResult || (inputUrl ? mockStatsResult : null);

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              📈 YouTube Stats
            </h1>
            <p className="text-slate-400">
              Deep dive into channel performance
            </p>
          </div>
        </div>

        {/* URL Input */}
        <div className="mobile-section">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            YouTube Channel URL
          </label>
          <div className="space-y-3">
            <input
              type="url"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://youtube.com/@channelname or channel URL"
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
                  <span>Analyzing Channel...</span>
                </>
              ) : (
                <>
                  <ChartBarIcon className="h-5 w-5" />
                  <span>Get Channel Stats</span>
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

        {/* Stats Results */}
        {currentResult && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mobile-section"
          >
            {/* Channel Header */}
            <div className="mobile-card mb-4">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={currentResult.channel.avatar}
                  alt={currentResult.channel.name}
                  className="w-16 h-16 rounded-full border-2 border-slate-600"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">
                    {currentResult.channel.name}
                  </h3>
                  <p className="text-sm text-slate-400 mb-2">
                    {currentResult.channel.handle}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="mobile-status-badge bg-red-500/20 text-red-400 border-red-500/30 text-xs">
                      📺 YouTube
                    </span>
                    <span className="text-xs text-slate-500">
                      Joined {currentResult.channel.joinDate}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric Tabs */}
            <div className="mobile-section">
              <div className="mobile-tab-bar">
                <button
                  onClick={() => setSelectedMetric("overview")}
                  className={`mobile-tab ${
                    selectedMetric === "overview" ? "mobile-tab-active" : "mobile-tab-inactive"
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setSelectedMetric("growth")}
                  className={`mobile-tab ${
                    selectedMetric === "growth" ? "mobile-tab-active" : "mobile-tab-inactive"
                  }`}
                >
                  Growth
                </button>
                <button
                  onClick={() => setSelectedMetric("videos")}
                  className={`mobile-tab ${
                    selectedMetric === "videos" ? "mobile-tab-active" : "mobile-tab-inactive"
                  }`}
                >
                  Videos
                </button>
              </div>
            </div>

            {/* Overview Tab */}
            {selectedMetric === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Key Metrics */}
                <div className="mobile-card mb-4">
                  <h4 className="font-medium text-white mb-3">📊 Key Metrics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <UserGroupIcon className="h-4 w-4 text-slate-400" />
                        <span className="text-xl font-bold text-white">
                          {currentResult.channel.subscribers}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">Subscribers</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <EyeIcon className="h-4 w-4 text-slate-400" />
                        <span className="text-xl font-bold text-white">
                          {currentResult.channel.totalViews}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">Total Views</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <VideoCameraIcon className="h-4 w-4 text-slate-400" />
                        <span className="text-xl font-bold text-white">
                          {currentResult.channel.videoCount}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">Videos</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <ChartBarIcon className="h-4 w-4 text-slate-400" />
                        <span className="text-xl font-bold text-white">
                          {currentResult.channel.avgViewsPerVideo}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">Avg Views</div>
                    </div>
                  </div>
                </div>

                {/* Performance Summary */}
                <div className="mobile-card mb-4">
                  <h4 className="font-medium text-white mb-3">⚡ Performance</h4>
                  <div className="space-y-3">
                    <div className="mobile-card-compact bg-slate-700/30">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">Engagement Rate</span>
                        <span className="font-bold text-green-400">
                          {currentResult.channel.engagementRate}%
                        </span>
                      </div>
                    </div>
                    <div className="mobile-card-compact bg-slate-700/30">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">Upload Frequency</span>
                        <span className="font-medium text-white">
                          {currentResult.channel.uploadFrequency}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Top Categories */}
                <div className="mobile-card mb-4">
                  <h4 className="font-medium text-white mb-3">🏷️ Top Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentResult.channel.topCategories.map((category, index) => (
                      <span
                        key={index}
                        className="mobile-status-badge bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Growth Tab */}
            {selectedMetric === "growth" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mobile-card mb-4">
                  <h4 className="font-medium text-white mb-3">📈 Growth Metrics</h4>
                  <div className="space-y-4">
                    <div className="mobile-card-compact bg-slate-700/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <UserGroupIcon className="h-4 w-4 text-slate-400" />
                          <span className="text-sm text-slate-300">Subscriber Growth</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`font-bold ${getGrowthColor(currentResult.channel.subscriberGrowth)}`}>
                            {currentResult.channel.subscriberGrowth > 0 ? '+' : ''}{currentResult.channel.subscriberGrowth}%
                          </span>
                          {getGrowthIcon(currentResult.channel.subscriberGrowth)}
                        </div>
                      </div>
                    </div>

                    <div className="mobile-card-compact bg-slate-700/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <EyeIcon className="h-4 w-4 text-slate-400" />
                          <span className="text-sm text-slate-300">View Growth</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`font-bold ${getGrowthColor(currentResult.channel.viewGrowth)}`}>
                            {currentResult.channel.viewGrowth > 0 ? '+' : ''}{currentResult.channel.viewGrowth}%
                          </span>
                          {getGrowthIcon(currentResult.channel.viewGrowth)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Competitor Comparison */}
                {currentResult.competitorComparison && (
                  <div className="mobile-card mb-4">
                    <h4 className="font-medium text-white mb-3">🏆 Category Ranking</h4>
                    <div className="mobile-card-compact bg-gradient-to-r from-sky-500/10 to-purple-500/10 border-sky-500/30">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-sky-400 mb-1">
                          #{currentResult.competitorComparison.rank}
                        </div>
                        <div className="text-xs text-slate-300 mb-2">
                          in {currentResult.competitorComparison.category}
                        </div>
                        <div className="text-xs text-slate-400">
                          Top {100 - currentResult.competitorComparison.percentile}% of creators
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Videos Tab */}
            {selectedMetric === "videos" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mobile-card mb-4">
                  <h4 className="font-medium text-white mb-3">🎬 Recent Videos</h4>
                  <div className="space-y-3">
                    {currentResult.recentVideos.map((video, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="mobile-card-compact bg-slate-700/30"
                      >
                        <div className="flex items-start space-x-3">
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-16 h-9 object-cover rounded flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium text-white text-xs mb-1 line-clamp-2">
                              {video.title}
                            </h5>
                            <div className="flex items-center space-x-3 text-xs text-slate-400">
                              <div className="flex items-center space-x-1">
                                <EyeIcon className="h-3 w-3" />
                                <span>{video.views}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <ClockIcon className="h-3 w-3" />
                                <span>{video.duration}</span>
                              </div>
                              <span>{video.uploadDate}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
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

            {/* Quick Actions */}
            <div className="mobile-card">
              <h4 className="font-medium text-white mb-3">⚡ Quick Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  className="mobile-button-secondary text-sm py-2 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <BookmarkIcon className="h-4 w-4" />
                  <span>Save Report</span>
                </motion.button>
                <motion.button
                  className="mobile-button-secondary text-sm py-2 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ShareIcon className="h-4 w-4" />
                  <span>Share Stats</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <div className="mobile-section mobile-footer-space">
            <h2 className="mobile-section-title">🕒 Recent Searches</h2>
            <div className="space-y-2">
              {recentSearches.slice(0, 3).map((search, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="mobile-card-compact w-full text-left hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200"
                  onClick={() => setInputUrl(search)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center space-x-3">
                    <MagnifyingGlassIcon className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span className="text-sm text-white truncate">{search}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default YTStatsMobile;
