import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SparklesIcon,
  PlayCircleIcon,
  PhotoIcon,
  CalendarDaysIcon,
  ArrowTrendingUpIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  FolderIcon,
  Cog6ToothIcon,
  UserCircleIcon,
  CreditCardIcon,
  QuestionMarkCircleIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
// Using only outline icons for consistency and to avoid import issues
// import { ... } from "@heroicons/react/24/solid";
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

interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.ReactNode;
  iconActive: React.ReactNode;
  description: string;
  group: "primary" | "secondary";
  color: string;
}

interface MobileBottomNavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user?: any;
  userPlan?: string;
  onSignOut?: () => void;
  onNavigateToBilling?: () => void;
  onNavigateToAccount?: () => void;
}

export const MobileBottomNavigation: React.FC<MobileBottomNavigationProps> = ({
  activeTab,
  setActiveTab,
  user,
  userPlan = "free",
  onSignOut,
  onNavigateToBilling,
  onNavigateToAccount,
}) => {
  const { isMobile } = useScreenSize();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Auto-hide on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY <= lastScrollY || currentScrollY < 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const primaryNavItems: NavItem[] = [
    {
      id: "studioHub",
      label: "Hub",
      icon: <HomeIcon className="h-6 w-6" />,
      iconActive: <HomeIcon className="h-6 w-6" />,
      description: "Your creative dashboard",
      group: "primary",
      color: "from-sky-500 to-blue-500",
    },
    {
      id: "generator",
      label: "Create",
      icon: <PlusIcon className="h-6 w-6" />,
      iconActive: <PlusIcon className="h-6 w-6" />,
      description: "Generate content",
      group: "primary",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "trends",
      label: "Trends",
      icon: <ArrowTrendingUpIcon className="h-6 w-6" />,
      iconActive: <ArrowTrendingUpIcon className="h-6 w-6" />,
      description: "Discover opportunities",
      group: "primary",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "channelAnalysis",
      label: "Analyze",
      icon: <ChartBarIcon className="h-6 w-6" />,
      iconActive: <ChartBarIcon className="h-6 w-6" />,
      description: "YouTube analytics",
      group: "primary",
      color: "from-orange-500 to-red-500",
    },
  ];

  const secondaryNavItems: NavItem[] = [
    {
      id: "thumbnailMaker",
      label: "Thumbnails",
      icon: <PhotoIcon className="h-5 w-5" />,
      iconActive: <PhotoIcon className="h-5 w-5" />,
      description: "Design eye-catching visuals",
      group: "secondary",
      color: "from-pink-500 to-rose-500",
    },
    {
      id: "canvas",
      label: "Canvas",
      icon: <SparklesIcon className="h-5 w-5" />,
      iconActive: <SparklesIcon className="h-5 w-5" />,
      description: "Visual creation studio",
      group: "secondary",
      color: "from-violet-500 to-purple-500",
    },
    {
      id: "calendar",
      label: "Calendar",
      icon: <CalendarDaysIcon className="h-5 w-5" />,
      iconActive: <CalendarDaysIcon className="h-5 w-5" />,
      description: "Content scheduling",
      group: "secondary",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "strategy",
      label: "Strategy",
      icon: <ClipboardDocumentListIcon className="h-5 w-5" />,
      iconActive: <ClipboardDocumentListIcon className="h-5 w-5" />,
      description: "Content planning",
      group: "secondary",
      color: "from-indigo-500 to-blue-500",
    },
    {
      id: "youtubeStats",
      label: "YT Stats",
      icon: <PlayCircleIcon className="h-5 w-5" />,
      iconActive: <PlayCircleIcon className="h-5 w-5" />,
      description: "YouTube statistics",
      group: "secondary",
      color: "from-red-500 to-orange-500",
    },
    {
      id: "history",
      label: "History",
      icon: <FolderIcon className="h-5 w-5" />,
      iconActive: <FolderIcon className="h-5 w-5" />,
      description: "Past generations",
      group: "secondary",
      color: "from-slate-500 to-gray-500",
    },
  ];

  const handleTabClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  if (!isMobile) return null;

  return (
    <>
      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Comprehensive Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 30,
              opacity: { duration: 0.2 }
            }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-t border-slate-700/50 rounded-t-3xl shadow-2xl"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
              <div>
                <h2 className="text-xl font-bold text-white">CreateGen Studio</h2>
                <p className="text-sm text-slate-400">
                  {user ? `Welcome, ${user.displayName || user.email?.split('@')[0]}` : "Welcome"}
                </p>
              </div>
              <motion.button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-full text-slate-400 hover:text-white transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <XMarkIcon className="h-6 w-6" />
              </motion.button>
            </div>

            {/* User Status */}
            {user && (
              <div className="px-6 py-4 border-b border-slate-700/50">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-purple-500 rounded-full flex items-center justify-center">
                    <UserCircleIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{user.displayName || "User"}</p>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        userPlan === "free" 
                          ? "bg-slate-700/50 text-slate-300" 
                          : "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30"
                      }`}>
                        {userPlan === "free" ? "Free Plan" : "Pro Plan"}
                      </span>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="text-xs text-slate-400">25 Credits</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Sections */}
            <div className="max-h-[60vh] overflow-y-auto">
              {/* Primary Tools */}
              <div className="p-6">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Primary Tools
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {primaryNavItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => handleTabClick(item.id)}
                      className={`p-4 rounded-2xl transition-all duration-200 ${
                        activeTab === item.id
                          ? "bg-gradient-to-br from-sky-500/20 to-purple-500/20 border border-sky-500/30 shadow-lg"
                          : "bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50"
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`p-3 rounded-xl mb-3 ${
                          activeTab === item.id 
                            ? "bg-gradient-to-br from-sky-500/30 to-purple-500/30" 
                            : "bg-slate-700/50"
                        }`}>
                          <div className={activeTab === item.id ? "text-sky-300" : "text-slate-400"}>
                            {activeTab === item.id ? item.iconActive : item.icon}
                          </div>
                        </div>
                        <h4 className={`font-semibold text-sm mb-1 ${
                          activeTab === item.id ? "text-white" : "text-slate-300"
                        }`}>
                          {item.label}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Secondary Tools */}
              <div className="px-6 pb-6">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  All Tools
                </h3>
                <div className="space-y-2">
                  {secondaryNavItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => handleTabClick(item.id)}
                      className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${
                        activeTab === item.id
                          ? "bg-gradient-to-r from-sky-500/20 to-purple-500/20 border border-sky-500/30"
                          : "bg-slate-800/30 hover:bg-slate-700/50"
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className={`p-2 rounded-lg mr-3 ${
                        activeTab === item.id 
                          ? "bg-gradient-to-br from-sky-500/30 to-purple-500/30" 
                          : "bg-slate-700/50"
                      }`}>
                        <div className={activeTab === item.id ? "text-sky-300" : "text-slate-400"}>
                          {activeTab === item.id ? item.iconActive : item.icon}
                        </div>
                      </div>
                      <div className="flex-1 text-left">
                        <p className={`font-medium text-sm ${
                          activeTab === item.id ? "text-white" : "text-slate-300"
                        }`}>
                          {item.label}
                        </p>
                        <p className="text-xs text-slate-400">{item.description}</p>
                      </div>
                      {activeTab === item.id && (
                        <div className="w-2 h-2 bg-sky-400 rounded-full" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Account Actions */}
              {user && (
                <div className="px-6 pb-6 border-t border-slate-700/50 pt-6">
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                    Account
                  </h3>
                  <div className="space-y-2">
                    <motion.button
                      onClick={() => {
                        onNavigateToAccount?.();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center p-3 rounded-xl bg-slate-800/30 hover:bg-slate-700/50 transition-all duration-200"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <UserCircleIcon className="h-5 w-5 text-slate-400 mr-3" />
                      <span className="text-sm text-slate-300">Profile Settings</span>
                    </motion.button>

                    <motion.button
                      onClick={() => {
                        onNavigateToBilling?.();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center p-3 rounded-xl bg-slate-800/30 hover:bg-slate-700/50 transition-all duration-200"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <CreditCardIcon className="h-5 w-5 text-slate-400 mr-3" />
                      <span className="text-sm text-slate-300">Billing & Credits</span>
                    </motion.button>

                    <motion.button
                      className="w-full flex items-center p-3 rounded-xl bg-slate-800/30 hover:bg-slate-700/50 transition-all duration-200"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <QuestionMarkCircleIcon className="h-5 w-5 text-slate-400 mr-3" />
                      <span className="text-sm text-slate-300">Help & Support</span>
                    </motion.button>

                    <motion.button
                      className="w-full flex items-center p-3 rounded-xl bg-slate-800/30 hover:bg-slate-700/50 transition-all duration-200"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <Cog6ToothIcon className="h-5 w-5 text-slate-400 mr-3" />
                      <span className="text-sm text-slate-300">Settings</span>
                    </motion.button>

                    <motion.button
                      onClick={() => {
                        onSignOut?.();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all duration-200"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <ArrowRightOnRectangleIcon className="h-5 w-5 mr-3" />
                      <span className="text-sm">Sign Out</span>
                    </motion.button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ 
          y: isVisible ? 0 : 100,
          opacity: isVisible ? 1 : 0 
        }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 30 
        }}
        className="fixed bottom-0 left-0 right-0 z-30 bg-slate-900/95 backdrop-blur-xl border-t border-slate-700/50 shadow-2xl"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center justify-around px-4 py-3">
          {/* Primary Navigation Items */}
          {primaryNavItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className="flex flex-col items-center justify-center min-w-0 flex-1 py-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`relative p-2 rounded-xl transition-all duration-300 ${
                activeTab === item.id 
                  ? "bg-gradient-to-br from-sky-500/20 to-purple-500/20 scale-110" 
                  : "hover:bg-slate-800/50"
              }`}>
                <div className={`transition-colors duration-200 ${
                  activeTab === item.id ? "text-sky-300" : "text-slate-400"
                }`}>
                  {activeTab === item.id ? item.iconActive : item.icon}
                </div>
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-1/2 w-1 h-1 bg-sky-400 rounded-full"
                    style={{ x: "-50%" }}
                  />
                )}
              </div>
              <span className={`text-xs font-medium mt-1 transition-colors duration-200 ${
                activeTab === item.id ? "text-sky-300" : "text-slate-500"
              }`}>
                {item.label}
              </span>
            </motion.button>
          ))}

          {/* Hamburger Menu Button */}
          <motion.button
            onClick={toggleMenu}
            className={`flex flex-col items-center justify-center min-w-0 flex-1 py-2 ${
              isMenuOpen ? "text-sky-300" : "text-slate-400"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`relative p-2 rounded-xl transition-all duration-300 ${
              isMenuOpen 
                ? "bg-gradient-to-br from-sky-500/20 to-purple-500/20 scale-110" 
                : "hover:bg-slate-800/50"
            }`}>
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </motion.div>
              {isMenuOpen && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-1 left-1/2 w-1 h-1 bg-sky-400 rounded-full"
                  style={{ x: "-50%" }}
                />
              )}
            </div>
            <span className={`text-xs font-medium mt-1 transition-colors duration-200 ${
              isMenuOpen ? "text-sky-300" : "text-slate-500"
            }`}>
              More
            </span>
          </motion.button>
        </div>
      </motion.div>
    </>
  );
};

export default MobileBottomNavigation;
