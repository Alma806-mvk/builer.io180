import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhotoIcon,
  SparklesIcon,
  EyeIcon,
  PlusCircleIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  StarIcon,
  SwatchIcon,
  BeakerIcon,
  LaptopIcon,
  RocketLaunchIcon,
  HeartIcon,
  BookmarkIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface ThumbnailTemplate {
  id: string;
  name: string;
  category: "YouTube" | "Instagram" | "TikTok" | "LinkedIn" | "Twitter";
  style: "Bold" | "Minimal" | "Colorful" | "Professional" | "Creative";
  previewUrl: string;
  description: string;
  tags: string[];
  premium?: boolean;
}

interface ThumbnailsMobileProps {
  onNavigateToDesktop?: () => void;
  onSelectTemplate?: (template: ThumbnailTemplate) => void;
  userPlan?: string;
  isPremiumUser?: boolean;
}

export const ThumbnailsMobile: React.FC<ThumbnailsMobileProps> = ({
  onNavigateToDesktop,
  onSelectTemplate,
  userPlan = "free",
  isPremiumUser = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStyle, setSelectedStyle] = useState<string>("All");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [currentTemplateIndex, setCurrentTemplateIndex] = useState(0);

  const categories = ["All", "YouTube", "Instagram", "TikTok", "LinkedIn", "Twitter"];
  const styles = ["All", "Bold", "Minimal", "Colorful", "Professional", "Creative"];

  const mockTemplates: ThumbnailTemplate[] = [
    {
      id: "1",
      name: "Bold Tech Review",
      category: "YouTube",
      style: "Bold",
      previewUrl: "https://picsum.photos/400/225?random=1",
      description: "Eye-catching design perfect for tech reviews",
      tags: ["tech", "review", "bold", "modern"],
    },
    {
      id: "2",
      name: "Minimal Lifestyle",
      category: "Instagram",
      style: "Minimal",
      previewUrl: "https://picsum.photos/400/400?random=2",
      description: "Clean and elegant for lifestyle content",
      tags: ["lifestyle", "minimal", "clean", "elegant"],
    },
    {
      id: "3",
      name: "Creative Tutorial",
      category: "YouTube",
      style: "Creative",
      previewUrl: "https://picsum.photos/400/225?random=3",
      description: "Perfect for how-to and tutorial videos",
      tags: ["tutorial", "creative", "educational", "fun"],
      premium: true,
    },
    {
      id: "4",
      name: "Professional Business",
      category: "LinkedIn",
      style: "Professional",
      previewUrl: "https://picsum.photos/400/225?random=4",
      description: "Corporate-ready business content",
      tags: ["business", "professional", "corporate", "linkedin"],
      premium: true,
    },
    {
      id: "5",
      name: "Colorful Gaming",
      category: "TikTok",
      style: "Colorful",
      previewUrl: "https://picsum.photos/400/400?random=5",
      description: "Vibrant design for gaming content",
      tags: ["gaming", "colorful", "vibrant", "entertainment"],
    },
    {
      id: "6",
      name: "Trendy Social",
      category: "Twitter",
      style: "Bold",
      previewUrl: "https://picsum.photos/400/225?random=6",
      description: "Trending design for social media",
      tags: ["social", "trending", "modern", "viral"],
    },
  ];

  const filteredTemplates = mockTemplates.filter(template => {
    const categoryMatch = selectedCategory === "All" || template.category === selectedCategory;
    const styleMatch = selectedStyle === "All" || template.style === selectedStyle;
    const premiumMatch = isPremiumUser || !template.premium;
    return categoryMatch && styleMatch && premiumMatch;
  });

  const toggleFavorite = (templateId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(templateId)) {
        newFavorites.delete(templateId);
      } else {
        newFavorites.add(templateId);
      }
      return newFavorites;
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "YouTube": return "📺";
      case "Instagram": return "📸";
      case "TikTok": return "🎵";
      case "LinkedIn": return "💼";
      case "Twitter": return "🐦";
      default: return "🌐";
    }
  };

  const getStyleColor = (style: string) => {
    switch (style) {
      case "Bold": return "text-red-400 bg-red-500/10 border-red-500/30";
      case "Minimal": return "text-slate-400 bg-slate-500/10 border-slate-500/30";
      case "Colorful": return "text-purple-400 bg-purple-500/10 border-purple-500/30";
      case "Professional": return "text-blue-400 bg-blue-500/10 border-blue-500/30";
      case "Creative": return "text-green-400 bg-green-500/10 border-green-500/30";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/30";
    }
  };

  const handlePrevTemplate = () => {
    setCurrentTemplateIndex(prev => 
      prev === 0 ? filteredTemplates.length - 1 : prev - 1
    );
  };

  const handleNextTemplate = () => {
    setCurrentTemplateIndex(prev => 
      prev === filteredTemplates.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              🎨 Thumbnail Designer
            </h1>
            <p className="text-slate-400">
              Browse templates and create stunning thumbnails
            </p>
          </div>
        </div>

        {/* Desktop Banner */}
        <div className="mobile-section">
          <div className="mobile-banner">
            <div className="flex items-center space-x-3 mb-3">
              <LaptopIcon className="h-6 w-6 text-sky-400" />
              <h3 className="text-lg font-semibold text-white">Full Studio Experience</h3>
            </div>
            <p className="mobile-banner-text mb-4">
              For the complete thumbnail editing experience with drag-and-drop tools, 
              custom text, and advanced design features, try the desktop version!
            </p>
            {onNavigateToDesktop && (
              <motion.button
                onClick={onNavigateToDesktop}
                className="mobile-button-secondary text-sm py-2 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <LaptopIcon className="h-4 w-4" />
                <span>Open Desktop Editor</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mobile-section">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Platform
          </label>
          <div className="mobile-scroll-container">
            <div className="flex space-x-3 pb-2">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex-shrink-0 flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-sky-600/20 to-purple-600/20 text-sky-300 border border-sky-500/30"
                      : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-lg">{getCategoryIcon(category)}</span>
                  <span>{category}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Style Filter */}
        <div className="mobile-section">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Style
          </label>
          <div className="mobile-scroll-container">
            <div className="flex space-x-2 pb-2">
              {styles.map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    selectedStyle === style
                      ? getStyleColor(style)
                      : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Template Carousel */}
        <div className="mobile-section">
          <h2 className="mobile-section-title">✨ Featured Templates</h2>
          
          {filteredTemplates.length > 0 && (
            <div className="relative">
              {/* Template Carousel */}
              <div className="mobile-card p-0 overflow-hidden">
                <motion.div
                  key={currentTemplateIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <img
                    src={filteredTemplates[currentTemplateIndex]?.previewUrl}
                    alt={filteredTemplates[currentTemplateIndex]?.name}
                    className="w-full h-48 object-cover"
                  />
                  
                  {/* Premium Badge */}
                  {filteredTemplates[currentTemplateIndex]?.premium && (
                    <div className="absolute top-3 right-3">
                      <span className="mobile-status-badge bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30">
                        <StarIcon className="h-3 w-3 mr-1" />
                        Pro
                      </span>
                    </div>
                  )}

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(filteredTemplates[currentTemplateIndex]?.id)}
                    className="absolute top-3 left-3 p-2 bg-black/50 backdrop-blur-sm rounded-full transition-all duration-200 hover:bg-black/70"
                  >
                    <HeartIcon 
                      className={`h-4 w-4 ${
                        favorites.has(filteredTemplates[currentTemplateIndex]?.id)
                          ? "text-red-400 fill-current"
                          : "text-white"
                      }`}
                    />
                  </button>

                  {/* Navigation Arrows */}
                  {filteredTemplates.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevTemplate}
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all duration-200"
                      >
                        <ArrowLeftIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={handleNextTemplate}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all duration-200"
                      >
                        <ArrowRightIcon className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </motion.div>

                {/* Template Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {filteredTemplates[currentTemplateIndex]?.name}
                      </h3>
                      <p className="text-sm text-slate-400">
                        {filteredTemplates[currentTemplateIndex]?.description}
                      </p>
                    </div>
                    <span className={`mobile-status-badge ${getStyleColor(filteredTemplates[currentTemplateIndex]?.style)}`}>
                      {filteredTemplates[currentTemplateIndex]?.style}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {filteredTemplates[currentTemplateIndex]?.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="mobile-status-badge bg-slate-700/50 text-slate-300 border-slate-600/50 text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <motion.button
                      onClick={() => onSelectTemplate?.(filteredTemplates[currentTemplateIndex])}
                      className="flex-1 mobile-button-primary text-sm py-3 flex items-center justify-center space-x-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <SparklesIcon className="h-4 w-4" />
                      <span>Use Template</span>
                    </motion.button>
                    <motion.button
                      className="p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl text-slate-300 hover:text-white transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Preview"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Carousel Dots */}
              {filteredTemplates.length > 1 && (
                <div className="flex justify-center space-x-2 mt-4">
                  {filteredTemplates.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTemplateIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-200 ${
                        index === currentTemplateIndex
                          ? "bg-sky-400 w-6"
                          : "bg-slate-600 hover:bg-slate-500"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Templates Grid */}
        <div className="mobile-section mobile-footer-space">
          <h2 className="mobile-section-title">🚀 Quick Start Templates</h2>
          <div className="grid grid-cols-2 gap-4">
            {filteredTemplates.slice(0, 6).map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="mobile-card-compact relative group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative">
                  <img
                    src={template.previewUrl}
                    alt={template.name}
                    className="w-full h-24 object-cover rounded-lg mb-2"
                  />
                  
                  {template.premium && (
                    <div className="absolute top-1 right-1">
                      <StarIcon className="h-3 w-3 text-amber-400" />
                    </div>
                  )}

                  <button
                    onClick={() => toggleFavorite(template.id)}
                    className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <HeartIcon 
                      className={`h-3 w-3 ${
                        favorites.has(template.id)
                          ? "text-red-400 fill-current"
                          : "text-white"
                      }`}
                    />
                  </button>
                </div>

                <h4 className="font-medium text-white text-xs mb-1 truncate">
                  {template.name}
                </h4>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {getCategoryIcon(template.category)} {template.category}
                  </span>
                  <motion.button
                    onClick={() => onSelectTemplate?.(template)}
                    className="text-xs text-sky-400 hover:text-sky-300 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Use
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThumbnailsMobile;
