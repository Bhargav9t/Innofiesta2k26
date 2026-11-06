/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const StageContext = createContext(null);

export function StageProvider({ children }) {
  const [isLampOn, setIsLampOnState] = useState(false);
  const [isCameraSettled, setIsCameraSettled] = useState(true);
  const [activeSection, setActiveSection] = useState(0);

  const setIsLampOn = useCallback((valOrFn) => {
    setIsLampOnState((prev) => (typeof valOrFn === 'function' ? valOrFn(prev) : valOrFn));
  }, []);

  const toggleLamp = useCallback(() => {
    setIsLampOnState((prev) => !prev);
  }, []);

  const resetStage = useCallback(() => {
    setIsLampOnState(true);
    setActiveSection(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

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
