'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, FileCode, X } from 'lucide-react';
import { projects, projectCategories, Project } from '@/lib/alishba-data';

export default function ProjectsApp() {
  const [activeCategory, setActiveCategory] = useState('LLM Projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = projects.filter((p) => p.category === activeCategory);

  return (
    <div className="flex flex-col sm:flex-row h-full">
      {/* Sidebar - desktop: vertical, mobile: horizontal pills */}
      <div
        className="sm:w-44 shrink-0 sm:border-r border-b sm:border-b-0 border-white/5 p-2 sm:p-3"
        style={{ background: 'rgba(255,255,255,0.02)' }}
      >
        <div className="hidden sm:block font-mono text-[10px] uppercase tracking-wider mb-3" style={{ color: 'var(--os-muted)' }}>
          Folders
        </div>
        <div className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSelectedProject(null); }}
              className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap sm:w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors shrink-0"
              style={{
                background: activeCategory === cat ? 'rgba(15, 255, 212, 0.1)' : 'transparent',
                color: activeCategory === cat ? '#0FFFD4' : 'var(--os-text)',
              }}
            >
              <Folder size={14} strokeWidth={1.5} />
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col sm:flex-row min-h-0">
        {/* Grid */}
        <div className="flex-1 p-3 sm:p-4 overflow-auto">
          <div className="font-mono text-[10px] uppercase tracking-wider mb-3" style={{ color: 'var(--os-muted)' }}>
            {activeCategory}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {filtered.map((project) => (
              <motion.button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="flex flex-col items-center gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-lg text-center transition-colors"
                style={{
                  background:
                    selectedProject?.id === project.id
                      ? 'rgba(15, 255, 212, 0.08)'
                      : 'rgba(255,255,255,0.03)',
                  border:
                    selectedProject?.id === project.id
                      ? '0.5px solid rgba(15, 255, 212, 0.3)'
                      : '0.5px solid transparent',
                }}
                whileHover={{ scale: 1.03 }}
              >
                <FileCode size={24} strokeWidth={1.5} style={{ color: '#0FFFD4' }} />
                <span className="text-[11px] sm:text-xs font-heading" style={{ color: 'var(--os-text)' }}>
                  {project.name}
                </span>
                <span className="text-[9px] sm:text-[10px] line-clamp-2" style={{ color: 'var(--os-muted)' }}>
                  {project.impact}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              key={selectedProject.id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="sm:border-l border-t sm:border-t-0 border-white/5 overflow-hidden shrink-0 sm:w-[260px]"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-sm" style={{ color: '#0FFFD4' }}>
                    {selectedProject.name}
                  </h3>
                  <button onClick={() => setSelectedProject(null)}>
                    <X size={14} strokeWidth={1.5} style={{ color: 'var(--os-muted)' }} />
                  </button>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--os-text)' }}>
                  {selectedProject.description}
                </p>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider mb-2" style={{ color: 'var(--os-muted)' }}>
                    Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono"
                        style={{
                          background: 'rgba(177, 111, 255, 0.15)',
                          color: '#B16FFF',
                          border: '0.5px solid rgba(177, 111, 255, 0.3)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-xs" style={{ color: 'var(--os-muted)' }}>
                  {selectedProject.impact}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
