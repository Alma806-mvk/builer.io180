import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SparklesIcon,
  WandIcon,
  RefreshCwIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PlusCircleIcon,
  AdjustmentsHorizontalIcon,
} from "@heroicons/react/24/outline";

import {
  Platform,
  ContentType,
  Language,
  AiPersona,
} from "../../types";

import {
  PLATFORMS,
  USER_SELECTABLE_CONTENT_TYPES,
  SUPPORTED_LANGUAGES,
  DEFAULT_AI_PERSONAS,
} from "../../constants";

import LoadingSpinner from "../LoadingSpinner";
import GeneratingContent from "../GeneratingContent";
import "../../styles/mobileOptimized.css";

interface GeneratorMobileProps {
  // Core state
  selectedPlatform: Platform;
  selectedContentType: ContentType;
  selectedLanguage: Language;
  selectedAiPersona: AiPersona;
  targetAudience: string;
  userInput: string;
  batchVariations: number;
  isLoading: boolean;
  error: string | null;
  generatedContent: string;
  
  // Premium features
  userPlan?: "free" | "pro" | "enterprise";
  isPremiumUser?: boolean;

  // Actions
  setSelectedPlatform: (platform: Platform) => void;
  setSelectedContentType: (type: ContentType) => void;
  setSelectedLanguage: (language: Language) => void;
  setSelectedAiPersona: (persona: AiPersona) => void;
  setTargetAudience: (audience: string) => void;
  setUserInput: (input: string) => void;
  setBatchVariations: (batch: number) => void;
  onGenerate: () => void;
  onClearAll?: () => void;
}

export const GeneratorMobile: React.FC<GeneratorMobileProps> = ({
  selectedPlatform,
  selectedContentType,
  selectedLanguage,
  selectedAiPersona,
  targetAudience,
  userInput,
  batchVariations,
  isLoading,
  error,
  generatedContent,
  userPlan = "free",
  isPremiumUser = false,
  setSelectedPlatform,
  setSelectedContentType,
  setSelectedLanguage,
  setSelectedAiPersona,
  setTargetAudience,
  setUserInput,
  setBatchVariations,
  onGenerate,
  onClearAll,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [textAreaHeight, setTextAreaHeight] = useState("120px");

  // Auto-expand textarea
  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setUserInput(e.target.value);
    
    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = "auto";
    const newHeight = Math.min(Math.max(textarea.scrollHeight, 120), 300);
    textarea.style.height = `${newHeight}px`;
    setTextAreaHeight(`${newHeight}px`);
  };

  const canGenerate = userInput.trim().length > 0 && !isLoading;

  const getContentTypePlaceholder = () => {
    switch (selectedContentType) {
      case "youtube_script":
        return "Describe your video idea, topic, or key points you want to cover...";
      case "youtube_title":
        return "Describe your video content to generate compelling titles...";
      case "youtube_description":
        return "Tell us about your video content for an optimized description...";
      case "social_media_post":
        return "What's your message or topic for this social media post?";
      case "blog_post":
        return "What's the main topic or key points for your blog post?";
      case "email_sequence":
        return "Describe your email campaign goals and target audience...";
      default:
        return "Describe what you want to create...";
    }
  };

  const getCurrentTypeLabel = () => {
    const type = USER_SELECTABLE_CONTENT_TYPES.find(t => t.value === selectedContentType);
    return type?.label || "Content";
  };

  const getPlatformEmoji = (platform: Platform) => {
    switch (platform) {
      case "youtube": return "📺";
      case "instagram": return "📸";
      case "twitter": return "🐦";
      case "linkedin": return "💼";
      case "tiktok": return "🎵";
      case "facebook": return "👥";
      default: return "🌐";
    }
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              🚀 Content Generator
            </h1>
            <p className="text-slate-400">
              Turn your ideas into compelling content
            </p>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="mobile-section">
          <h2 className="mobile-section-title">⚙️ Configuration</h2>
          
          {/* Quick Platform Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Platform
            </label>
            <div className="grid grid-cols-3 gap-3">
              {PLATFORMS.map((platform) => (
                <motion.button
                  key={platform.value}
                  onClick={() => setSelectedPlatform(platform.value)}
                  className={`p-3 rounded-xl text-center transition-all duration-200 ${
                    selectedPlatform === platform.value
                      ? "bg-gradient-to-br from-sky-600/20 to-purple-600/20 text-sky-300 border border-sky-500/30"
                      : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-2xl mb-1">
                    {getPlatformEmoji(platform.value)}
                  </div>
                  <div className="text-xs font-medium">
                    {platform.label}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Content Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Content Type
            </label>
            <select
              value={selectedContentType}
              onChange={(e) => setSelectedContentType(e.target.value as ContentType)}
              className="mobile-select"
            >
              {USER_SELECTABLE_CONTENT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Main Input Area */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Your Idea 💡
            </label>
            <textarea
              value={userInput}
              onChange={handleTextAreaChange}
              placeholder={getContentTypePlaceholder()}
              className="mobile-textarea"
              style={{ height: textAreaHeight }}
              rows={4}
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-slate-500">
                {userInput.length} characters
              </span>
              {userInput.length > 0 && (
                <button
                  onClick={() => setUserInput("")}
                  className="text-xs text-slate-400 hover:text-white transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Advanced Options Toggle */}
          <motion.button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="mobile-button-secondary mb-4 flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <AdjustmentsHorizontalIcon className="h-5 w-5" />
            <span>Advanced Options</span>
            {showAdvanced ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : (
              <ChevronDownIcon className="h-4 w-4" />
            )}
          </motion.button>

          {/* Advanced Options Panel */}
          <AnimatePresence>
            {showAdvanced && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mobile-card p-4 space-y-4">
                  {/* AI Persona */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      AI Persona
                    </label>
                    <select
                      value={selectedAiPersona}
                      onChange={(e) => setSelectedAiPersona(e.target.value as AiPersona)}
                      className="mobile-select"
                    >
                      {DEFAULT_AI_PERSONAS.map((persona) => (
                        <option key={persona.value} value={persona.value}>
                          {persona.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Target Audience */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Target Audience
                    </label>
                    <input
                      type="text"
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      placeholder="e.g., Young professionals, Tech enthusiasts, Gamers"
                      className="mobile-input"
                    />
                  </div>

                  {/* Language */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Language
                    </label>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value as Language)}
                      className="mobile-select"
                    >
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <option key={lang.value} value={lang.value}>
                          {lang.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Batch Variations - Premium Feature */}
                  {isPremiumUser && (
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Number of Variations
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={batchVariations}
                          onChange={(e) => setBatchVariations(parseInt(e.target.value))}
                          className="flex-1"
                        />
                        <span className="text-sky-400 font-medium w-8">
                          {batchVariations}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Generate Button */}
        <div className="mobile-section">
          <motion.button
            onClick={onGenerate}
            disabled={!canGenerate}
            className={`mobile-button-primary flex items-center justify-center space-x-3 ${
              !canGenerate 
                ? "opacity-50 cursor-not-allowed" 
                : "hover:shadow-2xl active:scale-95"
            }`}
            whileHover={canGenerate ? { scale: 1.02 } : {}}
            whileTap={canGenerate ? { scale: 0.98 } : {}}
          >
            {isLoading ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <SparklesIcon className="h-6 w-6" />
                <span>Generate {getCurrentTypeLabel()}</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mobile-section">
            <div className="mobile-card bg-red-500/10 border-red-500/30 text-red-400">
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="mobile-section">
            <GeneratingContent />
          </div>
        )}

        {/* Output Section */}
        {generatedContent && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mobile-section mobile-footer-space"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="mobile-section-title">✨ Generated Content</h2>
              <div className="flex space-x-2">
                <motion.button
                  onClick={() => navigator.clipboard.writeText(generatedContent)}
                  className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Copy to clipboard"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </motion.button>
                <motion.button
                  onClick={onGenerate}
                  className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Regenerate"
                >
                  <RefreshCwIcon className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
            
            <div className="mobile-card">
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
                  {generatedContent}
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default GeneratorMobile;
