/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const StageContext = createContext(null);

const STORAGE_KEY = 'innofiesta_lamp_on';

export function StageProvider({ children }) {
  // 1. isLampOn: defaults to true so the site is instantly active, illuminated and populated
  const [isLampOn, setIsLampOnState] = useState(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      return stored !== null ? stored === 'true' : true;
    } catch {
      return true;
    }
  });

  // 2. isCameraSettled: defaults to true so hero, 3D house, tracks, and footer are immediately visible
  const [isCameraSettled, setIsCameraSettled] = useState(true);

  // 3. activeSection: tracks scroll progress across diorama waypoints (0 to 4)
  const [activeSection, setActiveSection] = useState(0);

  // Setter for isLampOn with sessionStorage sync
  const setIsLampOn = useCallback((valOrFn) => {
    setIsLampOnState((prev) => {
      const nextVal = typeof valOrFn === 'function' ? valOrFn(prev) : valOrFn;
      try {
        sessionStorage.setItem(STORAGE_KEY, String(nextVal));
      } catch (err) {
        console.warn('Unable to persist lamp state to sessionStorage:', err);
      }
      return nextVal;
    });
  }, []);

  const toggleLamp = useCallback(() => {
    setIsLampOn((prev) => !prev);
  }, [setIsLampOn]);

  // Reset stage (turns off lamp, resets camera to hanging lamp, scrolls to top)
  const resetStage = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setIsLampOn(false);
    setIsCameraSettled(false);
    setActiveSection(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [setIsLampOn]);

  // 4. Lock document.body.style.overflow = 'hidden' when isCameraSettled is false,
  // and unlock smooth vertical scrolling once isCameraSettled is true.
  useEffect(() => {
    if (!isCameraSettled) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.scrollBehavior = 'smooth';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isCameraSettled]);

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
