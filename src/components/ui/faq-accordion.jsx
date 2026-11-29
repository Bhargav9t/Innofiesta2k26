import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function FaqAccordion({
  items = [],
  title,
  subtitle,
  className,
  ...props
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleItem = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className={cn('w-full max-w-4xl mx-auto py-8 relative font-sans', className)} {...props}>
      {title && (
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-serif font-black text-[#F0FAF5]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-xs sm:text-sm text-[#9EB3A8]">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <ul className="w-full mx-auto list-none p-0 flex flex-col clay-card !p-0 !rounded-2xl overflow-hidden bg-[#12231A] border border-[#9EB3A8]/20">
        {items.map((rawItem, index) => {
          const question = rawItem.question || rawItem.q;
          const answer = rawItem.answer || rawItem.a;
          const isActive = activeIndex === index;

          return (
            <motion.li
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'w-full relative transition-all duration-300 ease-in',
                'border-b border-[#9EB3A8]/15',
                'last:border-b-0',
                isActive ? 'border-b border-[#009865]/40' : ''
              )}
            >
              <button
                type="button"
                className={cn(
                  'flex flex-row items-center justify-start w-full min-h-[64px] py-4 relative m-0 px-4 pl-14 cursor-pointer',
                  'border-l-[6px] md:border-l-[10px] transition-all duration-200 text-left outline-none text-base md:text-lg',
                  isActive
                    ? 'border-l-[#009865] bg-[#0A130E]/40 text-[#F0FAF5] font-semibold'
                    : 'border-l-[#9EB3A8]/20 bg-transparent text-[#9EB3A8] hover:border-l-[#009865] hover:text-[#F0FAF5] hover:bg-[#0A130E]/20'
                )}
                onClick={() => toggleItem(index)}
                aria-expanded={isActive}
              >
                {/* Plus / Minus Indicator */}
                <span
                  className={cn(
                    'absolute left-4 md:left-5 top-1/2 -translate-y-1/2 transition-all duration-200 leading-none select-none font-mono font-light',
                    isActive
                      ? 'text-[32px] md:text-[38px] text-[#009865]'
                      : 'text-[24px] md:text-[28px] text-[#9EB3A8]/60'
                  )}
                >
                  {isActive ? '−' : '+'}
                </span>

                <span className="pr-8 font-serif font-bold text-base sm:text-lg text-[#F0FAF5]">
                  {question}
                </span>

                {/* Right Corner Chevron */}
                <span
                  className={cn(
                    'absolute right-6 block w-2.5 h-2.5 border-t-[3px] border-r-[3px] transition-transform duration-200 ease-in-out',
                    isActive
                      ? 'rotate-[-44deg] border-[#009865]'
                      : 'rotate-[133deg] border-[#9EB3A8]/50'
                  )}
                />
              </button>

              {/* Animated Expansion using CSS Grid */}
              <div
                className={cn(
                  'grid transition-all duration-300 ease-in-out w-full',
                  'border-l-[6px] md:border-l-[10px]',
                  isActive
                    ? 'grid-rows-[1fr] border-l-[#009865] bg-[#0A130E]/40'
                    : 'grid-rows-[0fr] border-l-[#9EB3A8]/20 bg-transparent'
                )}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-row items-start justify-start w-full px-4 pl-14 pb-6 pt-2 text-sm sm:text-base font-normal text-[#9EB3A8] leading-relaxed border-t border-[#9EB3A8]/10">
                    <span className="opacity-95">{answer}</span>
                  </div>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export default FaqAccordion;
