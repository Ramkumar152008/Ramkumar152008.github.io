import React, { useState, useEffect } from 'react';
import { X, Save, RotateCcw, Lock, Check, Sparkles, Plus, Trash2 } from 'lucide-react';
import { useProfile, PortfolioContent } from '../../context/ProfileContext';
import { Project } from '../../types';

export const EditProfileModal: React.FC = () => {
  const { content, isEditModalOpen, closeEditModal, saveContent, resetToDefaults, lockEditor } = useProfile();
  const [formData, setFormData] = useState<PortfolioContent>(content);
  const [activeTab, setActiveTab] = useState<'general' | 'projects' | 'links'>('general');
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setFormData(content);
  }, [content, isEditModalOpen]);

  if (!isEditModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveContent(formData);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleReset = () => {
    if (window.confirm('Reset all portfolio content and projects back to defaults?')) {
      resetToDefaults();
    }
  };

  const updateProject = (index: number, field: keyof Project, value: string) => {
    const updated = [...formData.projects];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, projects: updated });
  };

  const addNewProject = () => {
    const nextNum = String(formData.projects.length + 1).padStart(2, '0');
    const newId = `project-${Date.now()}`;
    const newProject: Project = {
      id: newId,
      number: nextNum,
      title: 'New AI Project',
      name: 'New AI Project',
      slug: newId,
      category: 'AI × Product',
      tagline: 'Short tagline for your new project',
      shortDescription: 'Describe the problem solved, AI workflow, and product impact.',
      domain: 'AI & Software',
      role: 'AI Product Builder',
      myContribution: 'Product strategy, architecture, and implementation.',
      technologies: ['React', 'TypeScript', 'AI / LLMs'],
      status: 'Working Prototype',
      impact: 'Measurable product outcome',
      tags: ['AI', 'Product'],
      githubUrl: formData.github,
      liveUrl: '',
      featured: true,
      isFlagship: false,
    };
    setFormData({ ...formData, projects: [newProject, ...formData.projects] });
  };

  const removeProject = (index: number) => {
    const updated = formData.projects.filter((_, i) => i !== index);
    setFormData({ ...formData, projects: updated });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 backdrop-blur-xs animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeEditModal();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#FBF9F6] rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#B84A24] text-white flex items-center justify-center font-bold text-sm">
              RK
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Portfolio Content Editor</h2>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Authenticated Administrator
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={lockEditor}
              className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Lock Editor"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
            <button
              type="button"
              onClick={closeEditModal}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 px-6 bg-[#FBF9F6] gap-2 overflow-x-auto">
          {[
            { id: 'general', label: 'Profile & Bio' },
            { id: 'projects', label: `Projects (${formData.projects.length})` },
            { id: 'links', label: 'Contact & Links' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-[#B84A24] text-[#B84A24]'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
          {savedToast && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-semibold flex items-center gap-2 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Changes saved to your browser!</span>
            </div>
          )}

          {/* TAB 1: GENERAL */}
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-[#B84A24] focus:outline-none text-slate-900 font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                    Role / Title
                  </label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-[#B84A24] focus:outline-none text-slate-900 font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                  Hero Tagline
                </label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-[#B84A24] focus:outline-none text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                  Supporting Bio / Value Proposition
                </label>
                <textarea
                  rows={3}
                  value={formData.supportingCopy}
                  onChange={(e) => setFormData({ ...formData, supportingCopy: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-[#B84A24] focus:outline-none text-slate-900 leading-relaxed"
                  required
                />
              </div>
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">
                  Add new projects or edit existing project details.
                </p>
                <button
                  type="button"
                  onClick={addNewProject}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#B84A24] hover:bg-[#B84A24] rounded-xl flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              {formData.projects.map((proj, index) => (
                <div key={proj.id || index} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B84A24]">
                      Project #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeProject(index)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Project Title</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => updateProject(index, 'title', e.target.value)}
                        className="w-full px-3 py-1.5 bg-[#FBF9F6] border border-slate-200 rounded-lg text-sm text-slate-900 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                      <input
                        type="text"
                        value={proj.category}
                        onChange={(e) => updateProject(index, 'category', e.target.value)}
                        className="w-full px-3 py-1.5 bg-[#FBF9F6] border border-slate-200 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tagline</label>
                    <input
                      type="text"
                      value={proj.tagline}
                      onChange={(e) => updateProject(index, 'tagline', e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#FBF9F6] border border-slate-200 rounded-lg text-sm text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Short Description</label>
                    <textarea
                      rows={2}
                      value={proj.shortDescription}
                      onChange={(e) => updateProject(index, 'shortDescription', e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#FBF9F6] border border-slate-200 rounded-lg text-sm text-slate-900"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Impact</label>
                      <input
                        type="text"
                        value={proj.impact}
                        onChange={(e) => updateProject(index, 'impact', e.target.value)}
                        className="w-full px-3 py-1.5 bg-[#FBF9F6] border border-slate-200 rounded-lg text-sm text-[#973311] font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">GitHub URL</label>
                      <input
                        type="text"
                        value={proj.githubUrl}
                        onChange={(e) => updateProject(index, 'githubUrl', e.target.value)}
                        className="w-full px-3 py-1.5 bg-[#FBF9F6] border border-slate-200 rounded-lg text-sm font-mono text-slate-600"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: LINKS */}
          {activeTab === 'links' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-mono"
                />
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={closeEditModal}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Close
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#B84A24] hover:bg-[#B84A24] active:scale-[0.98] rounded-xl shadow-xs transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
