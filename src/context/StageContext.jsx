/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const StageContext = createContext(null);

// sessionStorage key remembering that the site has been revealed.
// A reload within the same visit must never re-gate the main site.
const REVEALED_KEY = 'innofiesta_site_revealed';

function persistRevealed() {
  try {
    window.sessionStorage.setItem(REVEALED_KEY, '1');
  } catch {
    // sessionStorage unavailable (e.g. private mode) — the site still
    // reveals; it just won't be remembered across reloads.
  }
}

export function StageProvider({ children }) {
  // Show the hanging lamp intro on fresh page load / refresh.
  // Once revealed, it stays revealed across navigation until the page is refreshed.
  const [isLampOn, setIsLampOnState] = useState(false);
  const [isCameraSettled, setIsCameraSettled] = useState(true);
  const [activeSection, setActiveSection] = useState(0);

  // One-way reveal: once the site is visible it stays visible.
  // Pulling the lamp again — or any other caller asking for "off" —
  // must never hide the main site again.
  const setIsLampOn = useCallback((valOrFn) => {
    setIsLampOnState((prev) => {
      const next = typeof valOrFn === 'function' ? valOrFn(prev) : valOrFn;
      if (next === false) return prev;
      persistRevealed();
      return true;
    });
  }, []);

  // Kept for API compatibility; it only ever turns the lamp on.
  // It must never toggle the site back to hidden.
  const toggleLamp = useCallback(() => {
    persistRevealed();
    setIsLampOnState(true);
  }, []);

  const resetStage = useCallback(() => {
    setIsLampOnState(true);
    persistRevealed();
    setActiveSection(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  useEffect(() => {
    if (isLampOn) {
      persistRevealed();
    }
  }, [isLampOn]);

  const value = {
    isLampOn,
    setIsLampOn,
    toggleLamp,
    isCameraSettled,
    setIsCameraSettled,
    activeSection,
    setActiveSection,
    resetStage,
  };

  return (
    <StageContext.Provider value={value}>
      {children}
    </StageContext.Provider>
  );
}

export function useStage() {
  const ctx = useContext(StageContext);
  if (!ctx) {
    throw new Error('useStage must be used within a StageProvider');
  }
  return ctx;
}

export default StageContext;
