import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LightBulbIcon,
  ChartBarIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  SparklesIcon,
  BookOpenIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PlusCircleIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface ContentPillar {
  id: string;
  name: string;
  description: string;
  percentage: number;
  color: string;
}

interface StrategyTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  pillars: ContentPillar[];
}

interface StrategyMobileProps {
  onGenerateStrategy?: (data: any) => void;
  onSaveStrategy?: (strategy: any) => void;
  isGenerating?: boolean;
  generatedStrategy?: any;
  userPlan?: string;
}

export const StrategyMobile: React.FC<StrategyMobileProps> = ({
  onGenerateStrategy,
  onSaveStrategy,
  isGenerating = false,
  generatedStrategy,
  userPlan = "free",
}) => {
  const [niche, setNiche] = useState("");
  const [audience, setAudience] = useState("");
  const [goals, setGoals] = useState("");
  const [budget, setBudget] = useState<"low" | "medium" | "high">("medium");
  const [timeframe, setTimeframe] = useState<"30" | "90" | "180">("90");
  const [showToolkit, setShowToolkit] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const budgetOptions = [
    { value: "low", label: "Low ($0-500/month)", emoji: "💰" },
    { value: "medium", label: "Medium ($500-2K/month)", emoji: "💵" },
    { value: "high", label: "High ($2K+/month)", emoji: "💸" },
  ];

  const timeframeOptions = [
    { value: "30", label: "30 Days", description: "Quick wins" },
    { value: "90", label: "90 Days", description: "Balanced growth" },
    { value: "180", label: "6 Months", description: "Long-term strategy" },
  ];

  const strategyTemplates: StrategyTemplate[] = [
    {
      id: "growth",
      name: "Growth Hacker",
      description: "Rapid audience building and engagement",
      category: "Growth",
      pillars: [
        { id: "1", name: "Educational", description: "How-to content", percentage: 40, color: "#3b82f6" },
        { id: "2", name: "Entertainment", description: "Engaging content", percentage: 30, color: "#ef4444" },
        { id: "3", name: "Promotional", description: "Product/service promotion", percentage: 20, color: "#10b981" },
        { id: "4", name: "Personal", description: "Behind-the-scenes", percentage: 10, color: "#f59e0b" },
      ],
    },
    {
      id: "brand",
      name: "Brand Builder",
      description: "Authority and trust-focused strategy",
      category: "Branding",
      pillars: [
        { id: "1", name: "Thought Leadership", description: "Industry insights", percentage: 35, color: "#8b5cf6" },
        { id: "2", name: "Educational", description: "Value-driven content", percentage: 35, color: "#3b82f6" },
        { id: "3", name: "Case Studies", description: "Success stories", percentage: 20, color: "#06b6d4" },
        { id: "4", name: "Personal Brand", description: "Your story", percentage: 10, color: "#f59e0b" },
      ],
    },
    {
      id: "sales",
      name: "Sales Funnel",
      description: "Conversion-focused content strategy",
      category: "Sales",
      pillars: [
        { id: "1", name: "Awareness", description: "Problem identification", percentage: 30, color: "#ef4444" },
        { id: "2", name: "Consideration", description: "Solution education", percentage: 30, color: "#f59e0b" },
        { id: "3", name: "Decision", description: "Product demos", percentage: 25, color: "#10b981" },
        { id: "4", name: "Retention", description: "Customer success", percentage: 15, color: "#3b82f6" },
      ],
    },
  ];

  const canGenerate = niche.trim() && audience.trim() && goals.trim();

  const handleGenerate = () => {
    if (!canGenerate) return;
    
    const strategyData = {
      niche,
      audience,
      goals,
      budget,
      timeframe,
      template: selectedTemplate,
    };
    
    onGenerateStrategy?.(strategyData);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircleIcon className="h-4 w-4 text-green-400" />;
      case "in-progress": return <ClockIcon className="h-4 w-4 text-blue-400" />;
      case "pending": return <ExclamationTriangleIcon className="h-4 w-4 text-yellow-400" />;
      default: return <ClockIcon className="h-4 w-4 text-slate-400" />;
    }
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              🎯 Content Strategy
            </h1>
            <p className="text-slate-400">
              Plan your content for maximum impact
            </p>
          </div>
        </div>

        {/* Quick Strategy Form */}
        <div className="mobile-section">
          <h2 className="mobile-section-title">✨ Strategy Builder</h2>
          
          {/* Niche/Topic */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Your Niche or Topic
            </label>
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g., Tech reviews, Fitness, Cooking, Business tips"
              className="mobile-input"
            />
          </div>

          {/* Target Audience */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Target Audience
            </label>
            <input
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g., Young professionals, Fitness enthusiasts, Small business owners"
              className="mobile-input"
            />
          </div>

          {/* Goals */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Primary Goals
            </label>
            <textarea
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="e.g., Increase followers, Drive website traffic, Generate leads, Build authority"
              className="mobile-textarea"
              rows={3}
            />
          </div>

          {/* Budget Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Budget Range
            </label>
            <div className="space-y-2">
              {budgetOptions.map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => setBudget(option.value as any)}
                  className={`w-full p-3 rounded-xl text-left transition-all duration-200 ${
                    budget === option.value
                      ? "bg-gradient-to-r from-sky-600/20 to-purple-600/20 text-sky-300 border border-sky-500/30"
                      : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                  }`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{option.emoji}</span>
                    <span className="font-medium">{option.label}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Timeframe Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Strategy Timeframe
            </label>
            <div className="grid grid-cols-3 gap-2">
              {timeframeOptions.map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => setTimeframe(option.value as any)}
                  className={`p-3 rounded-xl text-center transition-all duration-200 ${
                    timeframe === option.value
                      ? "bg-gradient-to-br from-sky-600/20 to-purple-600/20 text-sky-300 border border-sky-500/30"
                      : "bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:border-slate-500/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="font-semibold text-sm mb-1">{option.label}</div>
                  <div className="text-xs">{option.description}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <motion.button
            onClick={handleGenerate}
            disabled={!canGenerate || isGenerating}
            className={`mobile-button-primary flex items-center justify-center space-x-3 ${
              !canGenerate || isGenerating
                ? "opacity-50 cursor-not-allowed"
                : "hover:shadow-2xl active:scale-95"
            }`}
            whileHover={canGenerate && !isGenerating ? { scale: 1.02 } : {}}
            whileTap={canGenerate && !isGenerating ? { scale: 0.98 } : {}}
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Generating Strategy...</span>
              </>
            ) : (
              <>
                <SparklesIcon className="h-5 w-5" />
                <span>Generate Strategy</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Strategy Templates */}
        <div className="mobile-section">
          <h2 className="mobile-section-title">📋 Quick Templates</h2>
          <div className="space-y-3">
            {strategyTemplates.map((template) => (
              <motion.div
                key={template.id}
                className={`mobile-card-compact cursor-pointer transition-all duration-200 ${
                  selectedTemplate === template.id
                    ? "ring-2 ring-sky-500/50 bg-sky-500/10"
                    : "hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10"
                }`}
                onClick={() => setSelectedTemplate(selectedTemplate === template.id ? null : template.id)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-white text-sm mb-1">
                      {template.name}
                    </h3>
                    <p className="text-xs text-slate-400 mb-2">
                      {template.description}
                    </p>
                    <span className="mobile-status-badge bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">
                      {template.category}
                    </span>
                  </div>
                  <ArrowRightIcon className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                    selectedTemplate === template.id ? "rotate-90" : ""
                  }`} />
                </div>

                {/* Template Details */}
                <AnimatePresence>
                  {selectedTemplate === template.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-3 pt-3 border-t border-slate-700/50"
                    >
                      <h4 className="text-xs font-medium text-slate-300 mb-2">Content Pillars:</h4>
                      <div className="space-y-2">
                        {template.pillars.map((pillar) => (
                          <div key={pillar.id} className="flex items-center space-x-2">
                            <div
                              className="w-3 h-3 rounded-full flex-shrink-0"
                              style={{ backgroundColor: pillar.color }}
                            />
                            <span className="text-xs text-white font-medium flex-1">
                              {pillar.name}
                            </span>
                            <span className="text-xs text-slate-400">
                              {pillar.percentage}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Show Toolkit Button */}
        <div className="mobile-section mobile-footer-space">
          <motion.button
            onClick={() => setShowToolkit(!showToolkit)}
            className="mobile-button-secondary flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <BookOpenIcon className="h-5 w-5" />
            <span>Creator's Toolkit</span>
            {showToolkit ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : (
              <ChevronDownIcon className="h-4 w-4" />
            )}
          </motion.button>

          {/* Toolkit Content */}
          <AnimatePresence>
            {showToolkit && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mt-4"
              >
                <div className="mobile-card">
                  <h3 className="text-lg font-semibold text-white mb-4">🛠️ Creator's Toolkit</h3>
                  
                  <div className="space-y-4">
                    {/* Content Calendar */}
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-sky-500/20 rounded-lg">
                        <CalendarDaysIcon className="h-5 w-5 text-sky-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-white text-sm">Content Calendar</h4>
                        <p className="text-xs text-slate-400">Plan and schedule your content</p>
                      </div>
                      {getStatusIcon("completed")}
                    </div>

                    {/* Analytics Dashboard */}
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <ChartBarIcon className="h-5 w-5 text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-white text-sm">Analytics Dashboard</h4>
                        <p className="text-xs text-slate-400">Track performance metrics</p>
                      </div>
                      {getStatusIcon("in-progress")}
                    </div>

                    {/* Audience Research */}
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-green-500/20 rounded-lg">
                        <UserGroupIcon className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-white text-sm">Audience Research</h4>
                        <p className="text-xs text-slate-400">Understand your audience better</p>
                      </div>
                      {getStatusIcon("pending")}
                    </div>

                    {/* Monetization Tools */}
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-yellow-500/20 rounded-lg">
                        <CurrencyDollarIcon className="h-5 w-5 text-yellow-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-white text-sm">Monetization Tools</h4>
                        <p className="text-xs text-slate-400">Revenue optimization strategies</p>
                      </div>
                      {getStatusIcon("pending")}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default StrategyMobile;
