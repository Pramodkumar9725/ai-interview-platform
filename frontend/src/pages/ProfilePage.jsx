import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  User,
  Mail,
  Briefcase,
  Layers,
  Key,
  Save,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Shield,
} from 'lucide-react';

export const ProfilePage = () => {
  const { user, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    targetRole: user?.targetRole || 'Full Stack Developer',
    experienceLevel: user?.experienceLevel || '1-3 years',
    preferredInterviewType: user?.preferredInterviewType || 'Mixed',
    bio: user?.bio || '',
    customGeminiKey: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      await updateProfile(formData);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update candidate profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Candidate Preferences & Settings</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Candidate Profile & AI Keys
        </h1>
        <p className="text-xs text-gray-400">
          Configure your default engineering role, seniority bar, and custom Gemini API key.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Candidate profile updated successfully!</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Card */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800 space-y-6 shadow-xl">
          <div className="flex items-center gap-2 text-white font-bold text-base border-b border-gray-800 pb-3">
            <User className="w-5 h-5 text-brand-400" />
            <span>Personal Information</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white focus:outline-none focus:border-brand-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-sm text-gray-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">Candidate Bio / Target Focus</label>
            <textarea
              name="bio"
              rows="3"
              value={formData.bio}
              onChange={handleChange}
              placeholder="e.g., Full Stack Engineer with 2 years of experience preparing for senior backend and distributed systems interviews..."
              className="w-full p-3 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Target Track Card */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800 space-y-6 shadow-xl">
          <div className="flex items-center gap-2 text-white font-bold text-base border-b border-gray-800 pb-3">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            <span>Default Interview Track</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">Default Role</label>
              <select
                name="targetRole"
                value={formData.targetRole}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white focus:outline-none focus:border-brand-500"
              >
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Data Analyst">Data Analyst</option>
                <option value="DevOps Engineer">DevOps Engineer</option>
                <option value="Machine Learning Engineer">Machine Learning Engineer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">Seniority Level</label>
              <select
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white focus:outline-none focus:border-brand-500"
              >
                <option value="Fresher">Fresher (0-1 yr)</option>
                <option value="1-3 years">Junior / Mid (1-3 yrs)</option>
                <option value="3-5 years">Senior (3-5 yrs)</option>
                <option value="5+ years">Lead / Principal (5+ yrs)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Custom API Key Card */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <Key className="w-5 h-5 text-amber-400" />
              <span>Google Gemini AI API Key (Optional)</span>
            </div>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-400 hover:underline flex items-center gap-1"
            >
              <span>Get Free Key at Google AI Studio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            By default, InterviewAI utilizes the server configuration or built-in high-fidelity simulation engine. If you want to use your own personal free-tier Google Gemini API key, enter it below.
          </p>

          <input
            type="password"
            name="customGeminiKey"
            value={formData.customGeminiKey}
            onChange={handleChange}
            placeholder={user?.hasCustomKey ? '••••••••••••••••••••••••••••' : 'AIzaSy... (Leave empty to use server default)'}
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white focus:outline-none focus:border-brand-500 font-mono"
          />
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
};
