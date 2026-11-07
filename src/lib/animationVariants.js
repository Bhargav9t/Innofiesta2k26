// Standard ease curve for snappy, physical industrial motion
export const EASING = [0.16, 1, 0.3, 1];

export const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASING,
    },
  }),
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -35 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASING,
    },
  }),
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 35 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASING,
    },
  }),
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: EASING,
    },
  }),
};

export const staggerContainer = (staggerTime = 0.1, delayTime = 0.05) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerTime,
      delayChildren: delayTime,
    },
  },
});

export const staggerCard = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: EASING,
    },
  },
};

