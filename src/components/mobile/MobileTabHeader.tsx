import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftIcon,
  EllipsisHorizontalIcon,
  ShareIcon,
  BookmarkIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import useScreenSize from "../../hooks/useScreenSize";
import "../../styles/mobileOptimized.css";

type ActiveTab = 
  | "studioHub"
  | "generator" 
  | "canvas"
  | "channelAnalysis"
  | "history"
  | "strategy"
  | "calendar"
  | "trends"
  | "youtubeStats"
  | "thumbnailMaker";

interface MobileTabHeaderProps {
  activeTab: ActiveTab;
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  showSearch?: boolean;
  showShare?: boolean;
  showBookmark?: boolean;
  showMenu?: boolean;
  onBack?: () => void;
  onSearch?: () => void;
  onShare?: () => void;
  onBookmark?: () => void;
  onMenu?: () => void;
  className?: string;
}

const getTabInfo = (tab: ActiveTab) => {
  const tabMap = {
    studioHub: { title: "Studio Hub", emoji: "🏠", subtitle: "Your creative dashboard" },
    generator: { title: "Generator", emoji: "✨", subtitle: "Create amazing content" },
    canvas: { title: "Canvas", emoji: "🎨", subtitle: "Visual creation studio" },
    channelAnalysis: { title: "YT Analysis", emoji: "📊", subtitle: "Channel insights" },
    history: { title: "History", emoji: "📚", subtitle: "Past generations" },
    strategy: { title: "Strategy", emoji: "🎯", subtitle: "Content planning" },
    calendar: { title: "Calendar", emoji: "📅", subtitle: "Schedule content" },
    trends: { title: "Trends", emoji: "🔥", subtitle: "Discover opportunities" },
    youtubeStats: { title: "YT Stats", emoji: "📈", subtitle: "Channel statistics" },
    thumbnailMaker: { title: "Thumbnails", emoji: "🖼️", subtitle: "Design visuals" },
  };
  
  return tabMap[tab] || { title: "CreateGen", emoji: "🚀", subtitle: "Studio" };
};

export const MobileTabHeader: React.FC<MobileTabHeaderProps> = ({
  activeTab,
  title,
  subtitle,
  showBack = false,
  showSearch = false,
  showShare = false,
  showBookmark = false,
  showMenu = true,
  onBack,
  onSearch,
  onShare,
  onBookmark,
  onMenu,
  className = "",
}) => {
  const { isMobile } = useScreenSize();
  const tabInfo = getTabInfo(activeTab);
  
  if (!isMobile) return null;

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`sticky top-0 z-20 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 ${className}`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left Side */}
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          {showBack && onBack ? (
            <motion.button
              onClick={onBack}
              className="p-2 rounded-xl bg-slate-800/50 text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </motion.button>
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-sky-500/30">
              <span className="text-lg">{tabInfo.emoji}</span>
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-white truncate">
              {title || tabInfo.title}
            </h1>
            {(subtitle || tabInfo.subtitle) && (
              <p className="text-sm text-slate-400 truncate">
                {subtitle || tabInfo.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2">
          {showSearch && onSearch && (
            <motion.button
              onClick={onSearch}
              className="p-2 rounded-xl bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </motion.button>
          )}

          {showBookmark && onBookmark && (
            <motion.button
              onClick={onBookmark}
              className="p-2 rounded-xl bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <BookmarkIcon className="h-5 w-5" />
            </motion.button>
          )}

          {showShare && onShare && (
            <motion.button
              onClick={onShare}
              className="p-2 rounded-xl bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShareIcon className="h-5 w-5" />
            </motion.button>
          )}

          {showMenu && onMenu && (
            <motion.button
              onClick={onMenu}
              className="p-2 rounded-xl bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <EllipsisHorizontalIcon className="h-5 w-5" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Progress bar or additional info can go here */}
      <motion.div
        className="h-0.5 bg-gradient-to-r from-sky-500 to-purple-500 origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
    </motion.div>
  );
};

export default MobileTabHeader;
