import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  ClockIcon,
  SparklesIcon,
  EyeIcon,
  DocumentDuplicateIcon,
  ShareIcon,
  TrashIcon,
  FunnelIcon,
  ArrowPathIcon,
  BookmarkIcon,
  HashtagIcon,
  CalendarDaysIcon,
  FolderIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface HistoryItem {
  id: string;
  title: string;
  content: string;
  contentType: "youtube_script" | "youtube_title" | "social_media_post" | "blog_post" | "email_sequence";
  platform: "youtube" | "instagram" | "tiktok" | "twitter" | "linkedin" | "facebook";
  createdAt: string;
  tags: string[];
  isFavorited: boolean;
  wordCount: number;
  engagement?: {
    views?: string;
    likes?: string;
    shares?: string;
  };
}

interface HistoryMobileProps {
  history?: HistoryItem[];
  onUseItem?: (item: HistoryItem) => void;
  onDeleteItem?: (itemId: string) => void;
  onDuplicateItem?: (item: HistoryItem) => void;
  onToggleFavorite?: (itemId: string) => void;
  onClearHistory?: () => void;
}

export const HistoryMobile: React.FC<HistoryMobileProps> = ({
  history = [],
  onUseItem,
  onDeleteItem,
  onDuplicateItem,
  onToggleFavorite,
  onClearHistory,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "favorites" | "recent">("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  const mockHistory: HistoryItem[] = history.length > 0 ? history : [
    {
      id: "1",
      title: "Tech Review Script",
      content: "Welcome back to TechReview! Today we're diving deep into the iPhone 15 Pro Max...",
      contentType: "youtube_script",
      platform: "youtube",
      createdAt: "2 hours ago",
      tags: ["tech", "review", "iphone", "apple"],
      isFavorited: true,
      wordCount: 1250,
      engagement: { views: "2.1M", likes: "45K", shares: "890" },
    },
    {
      id: "2",
      title: "Instagram Caption - Morning Routine",
      content: "Rise and shine! ☀️ Here's my 5-step morning routine that changed my life...",
      contentType: "social_media_post",
      platform: "instagram",
      createdAt: "1 day ago",
      tags: ["lifestyle", "morning", "routine", "wellness"],
      isFavorited: false,
      wordCount: 85,
    },
    {
      id: "3",
      title: "LinkedIn Article - Remote Work Tips",
      content: "The future of work is here, and it's remote. After 3 years of working remotely...",
      contentType: "blog_post",
      platform: "linkedin",
      createdAt: "3 days ago",
      tags: ["business", "remote", "productivity", "tips"],
      isFavorited: true,
      wordCount: 680,
    },
    {
      id: "4",
      title: "TikTok Hooks Collection",
      content: "Stop scrolling! 🛑 This video will change how you think about...",
      contentType: "social_media_post",
      platform: "tiktok",
      createdAt: "1 week ago",
      tags: ["hooks", "viral", "engagement", "tiktok"],
      isFavorited: false,
      wordCount: 45,
    },
    {
      id: "5",
      title: "Email Newsletter - Weekly Tech",
      content: "Hey tech enthusiasts! This week in tech: AI breakthrough, new gadgets...",
      contentType: "email_sequence",
      platform: "youtube",
      createdAt: "2 weeks ago",
      tags: ["newsletter", "tech", "weekly", "email"],
      isFavorited: false,
      wordCount: 420,
    },
  ];

  const contentTypes = [
    { value: "all", label: "All Types" },
    { value: "youtube_script", label: "Scripts" },
    { value: "social_media_post", label: "Social Posts" },
    { value: "blog_post", label: "Articles" },
    { value: "email_sequence", label: "Emails" },
  ];

  const filteredHistory = useMemo(() => {
    let filtered = mockHistory;

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply type filter
    if (selectedType !== "all") {
      filtered = filtered.filter(item => item.contentType === selectedType);
    }

    // Apply special filters
    switch (selectedFilter) {
      case "favorites":
        filtered = filtered.filter(item => item.isFavorited);
        break;
      case "recent":
        filtered = filtered.filter(item => {
          const createdDate = new Date();
          // Mock recent filter - last 7 days
          return true; // In real app, would check actual dates
        });
        break;
    }

    return filtered;
  }, [mockHistory, searchQuery, selectedType, selectedFilter]);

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

  const getContentTypeColor = (type: string) => {
    switch (type) {
      case "youtube_script": return "text-red-400 bg-red-500/10 border-red-500/30";
      case "social_media_post": return "text-purple-400 bg-purple-500/10 border-purple-500/30";
      case "blog_post": return "text-blue-400 bg-blue-500/10 border-blue-500/30";
      case "email_sequence": return "text-green-400 bg-green-500/10 border-green-500/30";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/30";
    }
  };

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case "youtube_script": return "Script";
      case "social_media_post": return "Social";
      case "blog_post": return "Article";
      case "email_sequence": return "Email";
      default: return "Content";
    }
  };

  const truncateContent = (content: string, maxLength: number = 100) => {
    return content.length > maxLength ? content.substring(0, maxLength) + "..." : content;
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              📚 Content History
            </h1>
            <p className="text-slate-400">
              Find and reuse your past creations
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mobile-section">
          <div className="relative mb-4">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, content, or tags..."
              className="mobile-input pl-10"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex space-x-2">
              {["all", "favorites", "recent"].map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setSelectedFilter(filter as any)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    selectedFilter === filter
                      ? "bg-gradient-to-r from-sky-600/20 to-purple-600/20 text-sky-300 border border-sky-500/30"
                      : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {filter === "all" && "All"}
                  {filter === "favorites" && "❤️ Saved"}
                  {filter === "recent" && "🕒 Recent"}
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FunnelIcon className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Advanced Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mb-4"
              >
                <div className="mobile-card">
                  <h4 className="font-medium text-white mb-3">Content Type</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {contentTypes.map((type) => (
                      <motion.button
                        key={type.value}
                        onClick={() => setSelectedType(type.value)}
                        className={`p-2 rounded-lg text-xs transition-all duration-200 ${
                          selectedType === type.value
                            ? "bg-gradient-to-r from-sky-600/20 to-purple-600/20 text-sky-300 border border-sky-500/30"
                            : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {type.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Summary */}
        <div className="mobile-section">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-300">
                {filteredHistory.length} result{filteredHistory.length !== 1 ? 's' : ''}
              </span>
              {searchQuery && (
                <span className="text-xs text-slate-500">
                  for "{searchQuery}"
                </span>
              )}
            </div>
            {filteredHistory.length > 0 && onClearHistory && (
              <motion.button
                onClick={onClearHistory}
                className="text-xs text-red-400 hover:text-red-300 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear All
              </motion.button>
            )}
          </div>
        </div>

        {/* History Items */}
        <div className="mobile-section mobile-footer-space">
          {filteredHistory.length > 0 ? (
            <div className="space-y-4">
              {filteredHistory.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="mobile-card"
                >
                  {/* Item Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">{getPlatformIcon(item.platform)}</span>
                        <h3 className="font-semibold text-white text-sm truncate">
                          {item.title}
                        </h3>
                      </div>
                      <div className="flex items-center space-x-2 flex-wrap">
                        <span className={`mobile-status-badge ${getContentTypeColor(item.contentType)} text-xs`}>
                          {getContentTypeLabel(item.contentType)}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center space-x-1">
                          <ClockIcon className="h-3 w-3" />
                          <span>{item.createdAt}</span>
                        </span>
                        <span className="text-xs text-slate-500">
                          {item.wordCount} words
                        </span>
                      </div>
                    </div>

                    <motion.button
                      onClick={() => onToggleFavorite?.(item.id)}
                      className="p-1 rounded transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <BookmarkIcon 
                        className={`h-4 w-4 ${
                          item.isFavorited 
                            ? "text-yellow-400 fill-current" 
                            : "text-slate-400 hover:text-slate-300"
                        }`}
                      />
                    </motion.button>
                  </div>

                  {/* Content Preview */}
                  <p className="text-sm text-slate-300 mb-3 leading-relaxed">
                    {truncateContent(item.content)}
                  </p>

                  {/* Tags */}
                  {item.tags.length > 0 && (
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="mobile-status-badge bg-slate-700/50 text-slate-300 border-slate-600/50 text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                        {item.tags.length > 3 && (
                          <span className="text-xs text-slate-500">
                            +{item.tags.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Engagement Stats (if available) */}
                  {item.engagement && (
                    <div className="mb-3 p-2 bg-slate-700/30 rounded-lg">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        {item.engagement.views && (
                          <div>
                            <div className="text-xs font-medium text-white">{item.engagement.views}</div>
                            <div className="text-xs text-slate-400">Views</div>
                          </div>
                        )}
                        {item.engagement.likes && (
                          <div>
                            <div className="text-xs font-medium text-white">{item.engagement.likes}</div>
                            <div className="text-xs text-slate-400">Likes</div>
                          </div>
                        )}
                        {item.engagement.shares && (
                          <div>
                            <div className="text-xs font-medium text-white">{item.engagement.shares}</div>
                            <div className="text-xs text-slate-400">Shares</div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <motion.button
                      onClick={() => onUseItem?.(item)}
                      className="flex-1 mobile-button-primary text-sm py-2 flex items-center justify-center space-x-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ArrowPathIcon className="h-4 w-4" />
                      <span>Re-use</span>
                    </motion.button>
                    <motion.button
                      onClick={() => onDuplicateItem?.(item)}
                      className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Duplicate"
                    >
                      <DocumentDuplicateIcon className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Share"
                    >
                      <ShareIcon className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      onClick={() => onDeleteItem?.(item.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400 hover:text-red-300 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Delete"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="mobile-card text-center py-8">
              <FolderIcon className="h-12 w-12 text-slate-500 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-white mb-2">
                {searchQuery ? "No results found" : "No content yet"}
              </h3>
              <p className="text-slate-400 mb-4">
                {searchQuery 
                  ? "Try adjusting your search or filters"
                  : "Start creating content to see your history here"
                }
              </p>
              {searchQuery && (
                <motion.button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedFilter("all");
                    setSelectedType("all");
                  }}
                  className="mobile-button-secondary text-sm py-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Clear Filters
                </motion.button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryMobile;
