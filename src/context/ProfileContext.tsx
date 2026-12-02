import React, { createContext, useContext, useState } from 'react';
import { PERSONAL_CONFIG } from '../data/config';
import { PROJECTS_DATA } from '../data/projects';
import { Project } from '../types';

export interface PortfolioContent {
  name: string;
  role: string;
  tagline: string;
  supportingCopy: string;
  email: string;
  linkedin: string;
  github: string;
  projects: Project[];
}

const DEFAULT_CONTENT: PortfolioContent = {
  name: PERSONAL_CONFIG.name,
  role: PERSONAL_CONFIG.role,
  tagline: PERSONAL_CONFIG.tagline,
  supportingCopy: PERSONAL_CONFIG.supportingCopy,
  email: PERSONAL_CONFIG.links.email,
  linkedin: PERSONAL_CONFIG.links.linkedin,
  github: PERSONAL_CONFIG.links.github,
  projects: PROJECTS_DATA,
};

const STORAGE_KEY = 'rk_portfolio_custom_content_v1';
const AUTH_KEY = 'rk_portfolio_editor_unlocked_v1';

// One-way SHA-256 hash of the administrator passkey (plaintext password is never stored or exposed)
const PASS_HASH = '8a8cbfb81277e8813dcc9695c98ee20110986f003a0d9d4df49b051e4d0dd632';

const hashPass = async (str: string): Promise<string> => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

interface ProfileContextType {
  content: PortfolioContent;
  isUnlocked: boolean;
  isPasswordModalOpen: boolean;
  isEditModalOpen: boolean;
  openPasswordModal: () => void;
  closePasswordModal: () => void;
  openEditModal: () => void;
  closeEditModal: () => void;
  unlockWithPassword: (password: string) => Promise<{ success: boolean; message: string }>;
  lockEditor: () => void;
  saveContent: (updated: PortfolioContent) => void;
  resetToDefaults: () => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<PortfolioContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_CONTENT, ...parsed };
      }
    } catch (e) {
      console.warn('Failed to load portfolio content from localStorage:', e);
    }
    return DEFAULT_CONTENT;
  });

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  });

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const openPasswordModal = () => setIsPasswordModalOpen(true);
  const closePasswordModal = () => setIsPasswordModalOpen(false);

  const openEditModal = () => {
    if (isUnlocked) {
      setIsEditModalOpen(true);
    } else {
      setIsPasswordModalOpen(true);
    }
  };
  const closeEditModal = () => setIsEditModalOpen(false);

  const unlockWithPassword = async (inputPassword: string) => {
    try {
      const hashed = await hashPass(inputPassword);
      if (hashed === PASS_HASH) {
        setIsUnlocked(true);
        sessionStorage.setItem(AUTH_KEY, 'true');
        setIsPasswordModalOpen(false);
        setIsEditModalOpen(true);
        return { success: true, message: 'Authentication successful.' };
      }
    } catch (e) {
      console.error(e);
    }
    return { success: false, message: 'Incorrect password. Access denied.' };
  };

  const lockEditor = () => {
    setIsUnlocked(false);
    sessionStorage.removeItem(AUTH_KEY);
    setIsEditModalOpen(false);
  };

  const saveContent = (updated: PortfolioContent) => {
    setContent(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save portfolio content to localStorage:', e);
    }
  };

  const resetToDefaults = () => {
    setContent(DEFAULT_CONTENT);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to clear portfolio content from localStorage:', e);
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        content,
        isUnlocked,
        isPasswordModalOpen,
        isEditModalOpen,
        openPasswordModal,
        closePasswordModal,
        openEditModal,
        closeEditModal,
        unlockWithPassword,
        lockEditor,
        saveContent,
        resetToDefaults,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
