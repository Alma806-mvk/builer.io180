import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LaptopIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  ArrowsPointingOutIcon,
  ShareIcon,
  DocumentDuplicateIcon,
  PlusIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

import "../../styles/mobileOptimized.css";

interface CanvasProject {
  id: string;
  name: string;
  lastModified: string;
  thumbnail: string;
  elements: number;
  shared?: boolean;
}

interface CanvasMobileProps {
  currentProject?: CanvasProject | null;
  recentProjects?: CanvasProject[];
  onNavigateToDesktop?: () => void;
  onSelectProject?: (project: CanvasProject) => void;
  onCreateNew?: () => void;
}

export const CanvasMobile: React.FC<CanvasMobileProps> = ({
  currentProject,
  recentProjects = [],
  onNavigateToDesktop,
  onSelectProject,
  onCreateNew,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<CanvasProject | null>(currentProject || null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const mockProjects: CanvasProject[] = recentProjects.length > 0 ? recentProjects : [
    {
      id: "1",
      name: "Content Strategy Mind Map",
      lastModified: "2 hours ago",
      thumbnail: "https://picsum.photos/300/200?random=1",
      elements: 15,
      shared: true,
    },
    {
      id: "2",
      name: "Video Production Workflow",
      lastModified: "1 day ago",
      thumbnail: "https://picsum.photos/300/200?random=2",
      elements: 23,
    },
    {
      id: "3",
      name: "Brand Guidelines Board",
      lastModified: "3 days ago",
      thumbnail: "https://picsum.photos/300/200?random=3",
      elements: 8,
      shared: true,
    },
  ];

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.25));
  };

  const handleZoomReset = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handleProjectSelect = (project: CanvasProject) => {
    setSelectedProject(project);
    onSelectProject?.(project);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      // Store initial touch position for panning
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault(); // Prevent scrolling
    if (e.touches.length === 1) {
      // Handle single finger pan
      const touch = e.touches[0];
      // Update pan offset based on touch movement
    }
  };

  return (
    <div className="mobile-container mobile-safe-area">
      <div className="mobile-fade-in">
        {/* Header */}
        <div className="mobile-section">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              🎨 Canvas Viewer
            </h1>
            <p className="text-slate-400">
              View and present your creative work
            </p>
          </div>
        </div>

        {/* Desktop Creation Banner */}
        <div className="mobile-section">
          <div className="mobile-banner">
            <div className="flex items-center space-x-3 mb-3">
              <LaptopIcon className="h-6 w-6 text-sky-400" />
              <h3 className="text-lg font-semibold text-white">For the Full Studio Experience</h3>
            </div>
            <p className="mobile-banner-text mb-4">
              Create, edit, and design with our full-featured canvas editor on desktop. 
              Mobile is perfect for viewing and presenting your work!
            </p>
            {onNavigateToDesktop && (
              <motion.button
                onClick={onNavigateToDesktop}
                className="mobile-button-secondary text-sm py-2 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <LaptopIcon className="h-4 w-4" />
                <span>Open Desktop Canvas</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Current Project Viewer */}
        {selectedProject && (
          <div className="mobile-section">
            <h2 className="mobile-section-title">👁️ Current Project</h2>
            <div className="mobile-card p-0 overflow-hidden">
              {/* Project Header */}
              <div className="p-4 border-b border-slate-700/50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {selectedProject.name}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {selectedProject.elements} elements • {selectedProject.lastModified}
                    </p>
                  </div>
                  {selectedProject.shared && (
                    <span className="mobile-status-badge bg-green-500/10 text-green-400 border-green-500/30">
                      <ShareIcon className="h-3 w-3 mr-1" />
                      Shared
                    </span>
                  )}
                </div>
              </div>

              {/* Canvas Viewer */}
              <div className="relative bg-slate-800/50">
                {/* Zoom Controls */}
                <div className="absolute top-3 right-3 z-10 flex space-x-2">
                  <motion.button
                    onClick={handleZoomOut}
                    className="p-2 bg-black/50 backdrop-blur-sm rounded-lg text-white hover:bg-black/70 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MagnifyingGlassMinusIcon className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    onClick={handleZoomReset}
                    className="px-3 py-2 bg-black/50 backdrop-blur-sm rounded-lg text-white text-xs font-medium hover:bg-black/70 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {Math.round(zoomLevel * 100)}%
                  </motion.button>
                  <motion.button
                    onClick={handleZoomIn}
                    className="p-2 bg-black/50 backdrop-blur-sm rounded-lg text-white hover:bg-black/70 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MagnifyingGlassPlusIcon className="h-4 w-4" />
                  </motion.button>
                </div>

                {/* Canvas Display */}
                <div
                  ref={canvasContainerRef}
                  className="h-64 overflow-hidden relative bg-gradient-to-br from-slate-100 to-white"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  style={{
                    backgroundImage: `url(${selectedProject.thumbnail})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  {/* Touch Interaction Overlay */}
                  <div className="absolute inset-0 bg-black/5" />
                  
                  {/* Pan and Zoom hint */}
                  <div className="absolute bottom-3 left-3 text-xs text-black/50 bg-white/80 px-2 py-1 rounded">
                    Pinch to zoom • Drag to pan
                  </div>
                </div>

                {/* Action Bar */}
                <div className="p-3 bg-slate-800/30 border-t border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <motion.button
                        className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title="View fullscreen"
                      >
                        <ArrowsPointingOutIcon className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title="Share project"
                      >
                        <ShareIcon className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title="Duplicate project"
                      >
                        <DocumentDuplicateIcon className="h-4 w-4" />
                      </motion.button>
                    </div>
                    
                    <span className="text-xs text-slate-400">
                      Read-only mode
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Projects */}
        <div className="mobile-section">
          <div className="flex items-center justify-between mb-4">
            <h2 className="mobile-section-title">📁 Recent Projects</h2>
            {onCreateNew && (
              <motion.button
                onClick={onCreateNew}
                className="p-2 bg-sky-600/20 hover:bg-sky-500/30 rounded-lg text-sky-400 hover:text-sky-300 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Create new project"
              >
                <PlusIcon className="h-4 w-4" />
              </motion.button>
            )}
          </div>

          <div className="space-y-3">
            {mockProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`mobile-card-compact cursor-pointer transition-all duration-200 ${
                  selectedProject?.id === project.id 
                    ? "ring-2 ring-sky-500/50 bg-sky-500/10" 
                    : "hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10"
                }`}
                onClick={() => handleProjectSelect(project)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-start space-x-3">
                  {/* Project Thumbnail */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={project.thumbnail}
                      alt={project.name}
                      className="w-16 h-12 object-cover rounded-lg border border-slate-600/50"
                    />
                    {project.shared && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-slate-800" />
                    )}
                  </div>

                  {/* Project Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white text-sm mb-1 truncate">
                      {project.name}
                    </h3>
                    <div className="flex items-center space-x-3 text-xs text-slate-400">
                      <span>{project.elements} elements</span>
                      <span>•</span>
                      <span>{project.lastModified}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex-shrink-0">
                    <motion.button
                      className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="View project"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectSelect(project);
                      }}
                    >
                      <EyeIcon className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Limitations Note */}
        <div className="mobile-section mobile-footer-space">
          <div className="mobile-card bg-amber-500/10 border-amber-500/30">
            <div className="flex items-start space-x-3">
              <ExclamationTriangleIcon className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-amber-200 mb-1">Mobile Viewing Mode</h3>
                <p className="text-sm text-amber-300/80">
                  You're in view-only mode on mobile. For full editing capabilities including 
                  drag-and-drop, text editing, and shape creation, please use the desktop version.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CanvasMobile;
