import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  SparklesIcon,
  LightBulbIcon,
  HashtagIcon,
  FilmIcon,
  ArrowRightIcon,
  CopyIcon,
  CheckIcon,
  CalendarDaysIcon,
  RocketLaunchIcon,
  FireIcon,
  BoltIcon,
  EyeIcon,
  ChartBarIcon,
  ClockIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface TrendData {
  id: string;
  name: string;
  status: "Growing Fast" | "Emerging" | "At Peak" | "Fading";
  trendScore: number;
  velocity: "🚀" | "📈" | "⚡" | "📉";
  strategicInsight: string;
  audienceAlignment: string;
  contentIdeas: {
    type: string;
    title: string;
  }[];
  keywords: string[];
  hashtags: string[];
  hookAndAngle: string;
  category: "Technology" | "Entertainment" | "Lifestyle" | "Business" | "Gaming" | "Health";
  timeframe: "24h" | "7d" | "30d";
  engagement: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface TrendsMobileProps {
  onNavigateToGenerator?: (contentType: string, idea: string) => void;
  onNavigateToCalendar?: (trend: string) => void;
  userPlan?: string;
}

export const TrendsMobile: React.FC<TrendsMobileProps> = ({
  onNavigateToGenerator,
  onNavigateToCalendar,
  userPlan = "free",
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>("24h");
  const [copiedIds, setCopiedIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);

  const categories = ["All", "Technology", "Entertainment", "Lifestyle", "Business", "Gaming", "Health"];
  const timeframes = [
    { value: "24h", label: "24 Hours" },
    { value: "7d", label: "7 Days" },
    { value: "30d", label: "30 Days" },
  ];

  const mockTrends: TrendData[] = [
    {
      id: "1",
      name: "AI Content Creation Tools",
      status: "Growing Fast",
      trendScore: 95,
      velocity: "🚀",
      strategicInsight: "Perfect timing for educational content about AI tools for creators",
      audienceAlignment: "High - matches tech-savvy content creators",
      contentIdeas: [
        { type: "Tutorial", title: "Top 10 AI Tools Every Creator Needs in 2024" },
        { type: "Review", title: "I Tested 5 AI Content Tools So You Don't Have To" },
        { type: "Case Study", title: "How AI Tools Doubled My Content Output" },
      ],
      keywords: ["AI content", "creator tools", "automation", "productivity"],
      hashtags: ["#AIContentCreation", "#CreatorTools", "#AIForCreators", "#ContentAutomation"],
      hookAndAngle: "The future of content creation is here - and it's powered by AI",
      category: "Technology",
      timeframe: "24h",
      engagement: "2.3M views",
      difficulty: "Easy",
    },
    {
      id: "2",
      name: "Sustainable Living Hacks",
      status: "Emerging",
      trendScore: 78,
      velocity: "📈",
      strategicInsight: "Growing environmental awareness creates opportunity for practical content",
      audienceAlignment: "Medium - appeals to environmentally conscious viewers",
      contentIdeas: [
        { type: "Lifestyle", title: "30-Day Zero Waste Challenge" },
        { type: "DIY", title: "5-Minute Eco-Friendly Home Swaps" },
        { type: "Tips", title: "Save Money While Saving the Planet" },
      ],
      keywords: ["sustainable living", "eco-friendly", "zero waste", "green lifestyle"],
      hashtags: ["#SustainableLiving", "#EcoFriendly", "#ZeroWaste", "#GreenLife"],
      hookAndAngle: "Small changes, big impact - transform your lifestyle sustainably",
      category: "Lifestyle",
      timeframe: "7d",
      engagement: "1.8M views",
      difficulty: "Medium",
    },
    {
      id: "3",
      name: "Remote Work Productivity",
      status: "At Peak",
      trendScore: 88,
      velocity: "⚡",
      strategicInsight: "Peak interest in remote work optimization presents immediate opportunity",
      audienceAlignment: "High - targets professional remote workers",
      contentIdeas: [
        { type: "Tips", title: "My Morning Routine for 10x Productivity" },
        { type: "Setup", title: "Perfect Home Office Setup on Any Budget" },
        { type: "Workflow", title: "How I Manage 50+ Projects Remotely" },
      ],
      keywords: ["remote work", "productivity", "work from home", "digital nomad"],
      hashtags: ["#RemoteWork", "#Productivity", "#WorkFromHome", "#DigitalNomad"],
      hookAndAngle: "Master remote work before everyone else figures it out",
      category: "Business",
      timeframe: "24h",
      engagement: "3.1M views",
      difficulty: "Easy",
    },
  ];

  const filteredTrends = mockTrends.filter(trend => {
    const categoryMatch = selectedCategory === "All" || trend.category === selectedCategory;
    const timeframeMatch = trend.timeframe === selectedTimeframe;
    return categoryMatch && timeframeMatch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Growing Fast": return "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
      case "Emerging": return "text-blue-400 bg-blue-500/10 border-blue-500/30";
      case "At Peak": return "text-orange-400 bg-orange-500/10 border-orange-500/30";
      case "Fading": return "text-red-400 bg-red-500/10 border-red-500/30";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/30";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Growing Fast": return <ArrowTrendingUpIcon className="h-4 w-4" />;
      case "Emerging": return <SparklesIcon className="h-4 w-4" />;
      case "At Peak": return <FireIcon className="h-4 w-4" />;
      case "Fading": return <ArrowTrendingDownIcon className="h-4 w-4" />;
      default: return <ArrowTrendingUpIcon className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "text-green-400 bg-green-500/10";
      case "Medium": return "text-yellow-400 bg-yellow-500/10";
      case "Hard": return "text-red-400 bg-red-500/10";
      default: return "text-slate-400 bg-slate-500/10";
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIds(prev => new Set([...prev, id]));
    setTimeout(() => {
      setCopiedIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }, 2000);
  };

  const handleGenerateContent = (trend: TrendData, idea: { type: string; title: string }) => {
    if (onNavigateToGenerator) {
      const contentType = idea.type.toLowerCase().includes('tutorial') ? 'youtube_script' : 'youtube_title';
      onNavigateToGenerator(contentType, `${idea.title} (Based on trending topic: ${trend.name})`);
    }
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              🔥 Trending Opportunities
            </h1>
            <p className="text-slate-400">
              Discover what's hot and create content that captures attention
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="mobile-section">
          {/* Timeframe Filter */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Timeframe
            </label>
            <div className="mobile-tab-bar">
              {timeframes.map((timeframe) => (
                <button
                  key={timeframe.value}
                  onClick={() => setSelectedTimeframe(timeframe.value)}
                  className={`mobile-tab ${
                    selectedTimeframe === timeframe.value 
                      ? "mobile-tab-active" 
                      : "mobile-tab-inactive"
                  }`}
                >
                  {timeframe.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Category
            </label>
            <div className="mobile-scroll-container">
              <div className="flex space-x-2 pb-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? "bg-gradient-to-r from-sky-600/20 to-purple-600/20 text-sky-300 border border-sky-500/30"
                        : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trends Feed */}
        <div className="mobile-section mobile-footer-space">
          <div className="space-y-6">
            {filteredTrends.map((trend, index) => (
              <motion.div
                key={trend.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="mobile-card"
              >
                {/* Trend Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {trend.name}
                    </h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`mobile-status-badge ${getStatusColor(trend.status)} flex items-center space-x-1`}>
                        {getStatusIcon(trend.status)}
                        <span>{trend.status}</span>
                      </span>
                      <span className="text-2xl">{trend.velocity}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-sky-400 mb-1">
                      {trend.trendScore}
                    </div>
                    <div className="text-xs text-slate-400">Trend Score</div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <EyeIcon className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                    <div className="text-sm font-medium text-white">{trend.engagement}</div>
                    <div className="text-xs text-slate-400">Views</div>
                  </div>
                  <div className="text-center">
                    <UserGroupIcon className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                    <div className="text-sm font-medium text-white">{trend.category}</div>
                    <div className="text-xs text-slate-400">Category</div>
                  </div>
                  <div className="text-center">
                    <ChartBarIcon className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                    <div className={`text-sm font-medium mobile-status-badge ${getDifficultyColor(trend.difficulty)}`}>
                      {trend.difficulty}
                    </div>
                    <div className="text-xs text-slate-400">Difficulty</div>
                  </div>
                </div>

                {/* Strategic Insight */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-slate-300 mb-2 flex items-center">
                    <LightBulbIcon className="h-4 w-4 mr-2 text-yellow-400" />
                    Strategic Insight
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {trend.strategicInsight}
                  </p>
                </div>

                {/* Content Ideas */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-slate-300 mb-3 flex items-center">
                    <SparklesIcon className="h-4 w-4 mr-2 text-sky-400" />
                    Content Ideas
                  </h4>
                  <div className="space-y-2">
                    {trend.contentIdeas.map((idea, ideaIndex) => (
                      <motion.div
                        key={ideaIndex}
                        className="mobile-card-compact bg-slate-700/30 hover:bg-slate-700/50 transition-colors"
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="mobile-status-badge bg-sky-500/20 text-sky-400 border-sky-500/30 text-xs">
                                {idea.type}
                              </span>
                            </div>
                            <p className="text-sm text-white font-medium">
                              {idea.title}
                            </p>
                          </div>
                          <button
                            onClick={() => handleGenerateContent(trend, idea)}
                            className="p-2 bg-gradient-to-r from-sky-600/20 to-purple-600/20 hover:from-sky-500/30 hover:to-purple-500/30 rounded-lg text-sky-400 hover:text-sky-300 transition-all duration-200"
                            title="Generate content"
                          >
                            <RocketLaunchIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Keywords & Hashtags */}
                <div className="grid grid-cols-1 gap-4 mb-4">
                  <div>
                    <h4 className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                      Keywords
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {trend.keywords.map((keyword, keywordIndex) => (
                        <button
                          key={keywordIndex}
                          onClick={() => copyToClipboard(keyword, `${trend.id}-keyword-${keywordIndex}`)}
                          className="mobile-status-badge bg-slate-700/50 text-slate-300 border-slate-600/50 hover:border-slate-500/70 text-xs cursor-pointer transition-all duration-200"
                        >
                          {keyword}
                          {copiedIds.has(`${trend.id}-keyword-${keywordIndex}`) ? (
                            <CheckIcon className="h-3 w-3 ml-1" />
                          ) : (
                            <CopyIcon className="h-3 w-3 ml-1" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hashtags */}
                <div className="mb-4">
                  <h4 className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider flex items-center">
                    <HashtagIcon className="h-3 w-3 mr-1" />
                    Hashtags
                  </h4>
                  <div className="mobile-scroll-container">
                    <div className="flex space-x-2 pb-2">
                      {trend.hashtags.map((hashtag, hashtagIndex) => (
                        <button
                          key={hashtagIndex}
                          onClick={() => copyToClipboard(hashtag, `${trend.id}-hashtag-${hashtagIndex}`)}
                          className="flex-shrink-0 mobile-status-badge bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs cursor-pointer transition-all duration-200 hover:bg-purple-500/30"
                        >
                          {hashtag}
                          {copiedIds.has(`${trend.id}-hashtag-${hashtagIndex}`) ? (
                            <CheckIcon className="h-3 w-3 ml-1" />
                          ) : (
                            <CopyIcon className="h-3 w-3 ml-1" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hook & Angle */}
                <div className="mb-4">
                  <h4 className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                    Hook & Angle
                  </h4>
                  <div className="mobile-card-compact bg-gradient-to-r from-sky-500/10 to-purple-500/10 border-sky-500/20">
                    <p className="text-sm text-sky-200 italic">
                      "{trend.hookAndAngle}"
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <motion.button
                    onClick={() => handleGenerateContent(trend, trend.contentIdeas[0])}
                    className="flex-1 mobile-button-primary text-sm py-3 flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <SparklesIcon className="h-4 w-4" />
                    <span>Generate Content</span>
                  </motion.button>
                  {onNavigateToCalendar && (
                    <motion.button
                      onClick={() => onNavigateToCalendar(trend.name)}
                      className="p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl text-slate-300 hover:text-white transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Add to calendar"
                    >
                      <CalendarDaysIcon className="h-5 w-5" />
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendsMobile;
