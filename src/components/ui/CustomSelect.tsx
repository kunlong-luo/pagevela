import React, { useState, useRef, useEffect, useLayoutEffect, useCallback, useId } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { getSelectPlacement, getNextEnabledIndex, findOptionByPrefix } from './custom-select-behavior';
import { useResumeStore } from '../../store/useResumeStore';

export interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  group?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  size?: 'xs' | 'sm' | 'md';
  align?: 'left' | 'right';
  dropUp?: boolean;
  maxMenuHeight?: string;
  id?: string;
  ariaLabel?: string;
  compact?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  className = '',
  triggerClassName = '',
  menuClassName = '',
  size = 'sm',
  align = 'left',
  dropUp = false,
  maxMenuHeight = 'max-h-64',
  id,
  ariaLabel,
  compact = false,
}) => {
  const uiLanguage = useResumeStore((state) => state.uiLanguage);
  const [isOpen, setIsOpen] = useState(false);
  const [activeValue, setActiveValue] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const searchRef = useRef({ text: '', time: 0 });
  const [coords, setCoords] = useState<ReturnType<typeof getSelectPlacement> | null>(null);

  const selectedOption = options.find((opt) => opt.value === value);
  const selectedIndex = options.findIndex((opt) => opt.value === value && !opt.disabled);
  const rememberedIndex = options.findIndex((opt) => opt.value === activeValue && !opt.disabled);
  const activeIndex = rememberedIndex >= 0 ? rememberedIndex
    : selectedIndex >= 0 ? selectedIndex : getNextEnabledIndex(options, -1, 1);
  const optionGroups = options.reduce<Array<{ label?: string; items: Array<{ option: SelectOption; index: number }> }>>((groups, option, index) => {
    const last = groups[groups.length - 1];
    if (last && last.label === option.group) last.items.push({ option, index });
    else groups.push({ label: option.group, items: [{ option, index }] });
    return groups;
  }, []);
  const optionId = useCallback((index: number) => listboxId + '-option-' + index, [listboxId]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    searchRef.current = { text: '', time: 0 };
  }, []);

  // Geometry is based on the actual portal size and the visible viewport.
  // Preserve the caller's max-height utility on the inner scroll surface.
  const calculatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return false;
    const rect = trigger.getBoundingClientRect();
    const visual = window.visualViewport;
    const viewport = {
      left: visual?.offsetLeft ?? 0,
      top: visual?.offsetTop ?? 0,
      right: (visual?.offsetLeft ?? 0) + (visual?.width ?? window.innerWidth),
      bottom: (visual?.offsetTop ?? 0) + (visual?.height ?? window.innerHeight),
    };
    if (rect.bottom <= viewport.top || rect.top >= viewport.bottom
      || rect.right <= viewport.left || rect.left >= viewport.right) {
      closeMenu();
      return false;
    }
    const menu = menuRef.current;
    const scroll = scrollRef.current;
    const cssHeight = scroll ? parseFloat(getComputedStyle(scroll).maxHeight) : NaN;
    const chrome = menu && scroll ? menu.offsetHeight - scroll.offsetHeight : 10;
    const desiredHeight = scroll
      ? Math.min(scroll.scrollHeight, Number.isFinite(cssHeight) ? cssHeight : Infinity) + chrome
      : 220;
    const next = getSelectPlacement(rect, viewport, menu?.offsetWidth ?? rect.width, desiredHeight, align, dropUp);
    if (next.maxHeight <= 0 || next.maxWidth <= 0) {
      closeMenu();
      return false;
    }
    setCoords((previous) => previous
      && previous.top === next.top && previous.left === next.left
      && previous.minWidth === next.minWidth && previous.maxWidth === next.maxWidth
      && previous.maxHeight === next.maxHeight && previous.isDropUp === next.isDropUp
      ? previous : next);
    return true;
  }, [align, dropUp, closeMenu]);

  const openMenu = (edge?: 'first' | 'last') => {
    if (disabled || !calculatePosition()) return;
    const index = edge === 'first' ? getNextEnabledIndex(options, -1, 1)
      : edge === 'last' ? getNextEnabledIndex(options, options.length, -1)
      : selectedIndex >= 0 ? selectedIndex : getNextEnabledIndex(options, -1, 1);
    setActiveValue(options[index]?.value ?? null);
    setIsOpen(true);
  };

  const commitOption = (index: number) => {
    const option = options[index];
    if (disabled || !option || option.disabled) return;
    closeMenu();
    // Restore focus before invoking a caller that may replace the trigger.
    triggerRef.current?.focus({ preventScroll: true });
    onChange(option.value);
  };

  const handleToggle = () => {
    if (disabled) return;
    triggerRef.current?.focus({ preventScroll: true });
    if (isOpen) closeMenu();
    else openMenu();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;
    if (key === 'Tab') {
      closeMenu();
      return; // Retain the document's native tab order and any dialog trap.
    }
    if (key === 'Escape' && isOpen) {
      event.preventDefault();
      event.stopPropagation(); // Close this listbox, not its containing dialog.
      closeMenu();
      return;
    }
    if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
      event.preventDefault();
      event.stopPropagation();
      const edge = key === 'Home' ? 'first' : key === 'End' ? 'last' : undefined;
      if (!isOpen) {
        openMenu(edge ?? (key === 'ArrowUp' && selectedIndex < 0 ? 'last' : undefined));
      } else {
        const next = edge === 'first' ? getNextEnabledIndex(options, -1, 1)
          : edge === 'last' ? getNextEnabledIndex(options, options.length, -1)
          : getNextEnabledIndex(options, activeIndex, key === 'ArrowDown' ? 1 : -1);
        if (next >= 0) setActiveValue(options[next].value);
      }
      return;
    }
    if ((key === 'Enter' || key === ' ') && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      if (activeIndex >= 0) commitOption(activeIndex);
      return;
    }
    if (key.length === 1 && key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey
      && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.stopPropagation();
      if (!isOpen) openMenu();
      const now = Date.now();
      const previous = now - searchRef.current.time <= 500 ? searchRef.current.text : '';
      const text = previous + key;
      searchRef.current = { text, time: now };
      // Repeated characters cycle through matching options; a longer prefix
      // continues from the current active option.
      const repeated = [...text].every((character) => character === key);
      const match = findOptionByPrefix(options, repeated ? key : text,
        (isOpen ? activeIndex : selectedIndex) - (repeated ? 0 : 1));
      if (match >= 0) setActiveValue(options[match].value);
    }
  };

  useLayoutEffect(() => {
    if (!isOpen) return;
    if (disabled) closeMenu();
    else calculatePosition();
  }, [isOpen, disabled, calculatePosition, closeMenu, options]);

  useEffect(() => {
    if (!isOpen) return;
    const contains = (target: EventTarget | null) => target instanceof Node
      && (triggerRef.current?.contains(target) || menuRef.current?.contains(target));
    const handleOutside = (event: Event) => {
      if (!contains(event.target)) closeMenu();
    };
    const handleScrollOrResize = (event: Event) => {
      if (event.target instanceof Node && menuRef.current?.contains(event.target)) return;
      calculatePosition();
    };
    document.addEventListener('pointerdown', handleOutside, true);
    document.addEventListener('focusin', handleOutside, true);
    window.addEventListener('blur', closeMenu);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    const visual = window.visualViewport;
    visual?.addEventListener('resize', handleScrollOrResize);
    visual?.addEventListener('scroll', handleScrollOrResize);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(calculatePosition);
    if (triggerRef.current) observer?.observe(triggerRef.current);
    if (menuRef.current) observer?.observe(menuRef.current);
    return () => {
      document.removeEventListener('pointerdown', handleOutside, true);
      document.removeEventListener('focusin', handleOutside, true);
      window.removeEventListener('blur', closeMenu);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      visual?.removeEventListener('resize', handleScrollOrResize);
      visual?.removeEventListener('scroll', handleScrollOrResize);
      observer?.disconnect();
    };
  }, [isOpen, calculatePosition, closeMenu]);

  // Scroll only the listbox's own scroll surface, never the editor/page.
  useLayoutEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    const scroll = scrollRef.current;
    const active = document.getElementById(optionId(activeIndex));
    if (!scroll || !active) return;
    const viewport = scroll.getBoundingClientRect();
    const rect = active.getBoundingClientRect();
    if (rect.top < viewport.top) scroll.scrollTop += rect.top - viewport.top;
    else if (rect.bottom > viewport.bottom) scroll.scrollTop += rect.bottom - viewport.bottom;
  }, [isOpen, activeIndex, coords?.maxHeight, optionId]);

  const sizeClasses = {
    xs: 'px-2 py-0.5 text-[11px] h-6 rounded-md gap-1',
    sm: 'px-2.5 py-1 text-xs h-7.5 rounded-lg gap-1.5',
    md: 'px-3 py-2 text-sm h-9.5 rounded-lg gap-2',
  };

  const defaultTriggerStyles = `
    inline-flex items-center justify-between font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800
    border border-slate-200/90 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-750
    transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
    shadow-[0_1px_2px_rgba(15,23,42,0.03)]
  `;

  // Format display label for trigger (clean up parenthetical suffixes in compact mode)
  const isPlaceholder = !selectedOption?.label;
  const rawLabel = selectedOption?.label ? selectedOption.label : (placeholder || '');
  const displayLabel = compact ? rawLabel.split('(')[0].split('（')[0].trim() : rawLabel;
  const accessibleName = ariaLabel || placeholder || selectedOption?.label || (uiLanguage === 'en' ? 'Choose an option' : '选择选项');

  return (
    <div id={id} className={`relative inline-block text-left group ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        aria-label={accessibleName}
        className={`
          ${sizeClasses[size]}
          ${defaultTriggerStyles}
          ${disabled ? 'opacity-50 cursor-not-allowed bg-slate-100 hover:bg-slate-100 border-slate-200' : 'cursor-pointer'}
          ${isOpen ? 'ring-2 ring-indigo-500/25 border-indigo-500 bg-white dark:bg-slate-800' : ''}
          ${compact ? 'max-w-[70px] sm:max-w-[90px] hover:max-w-[180px] transition-all duration-200 ease-out px-1.5' : ''}
          ${triggerClassName}
        `}
      >
        <span className="flex items-center gap-1.5 truncate flex-1 text-left">
          {selectedOption?.icon && (
            <span aria-hidden="true" className="shrink-0 text-slate-400">{selectedOption.icon}</span>
          )}
          <span className={`truncate ${isPlaceholder ? 'text-slate-400 dark:text-slate-500 font-normal' : ''}`}>
            {displayLabel || '\u00A0'}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-indigo-600' : ''
          }`}
        />
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          isOpen && coords ? (
              <motion.div
                ref={menuRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.12, ease: 'easeOut' }}
                style={{
                  position: 'fixed',
                  top: coords.isDropUp ? undefined : `${coords.top}px`,
                  bottom: coords.isDropUp ? `${window.innerHeight - coords.top}px` : undefined,
                  left: coords.left,
                  minWidth: coords.minWidth,
                  maxWidth: coords.maxWidth,
                  maxHeight: coords.maxHeight,
                  zIndex: 99999,
                }}
                id={listboxId}
                role="listbox"
                aria-label={accessibleName}
                data-custom-select-portal="true"
                className={`
                  w-max flex flex-col overflow-hidden
                  bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl
                  shadow-[0_12px_30px_-4px_rgba(15,23,42,0.16),0_4px_8px_-2px_rgba(15,23,42,0.06)] dark:shadow-[0_16px_36px_rgba(0,0,0,0.6)]
                  p-1
                  ${menuClassName}
                `}
              >
                <div ref={scrollRef} className={`min-h-0 overflow-y-auto ${maxMenuHeight} workspace-scrollbar`}>
                {options.length === 0 ? (
                  <div className="px-3 py-2 text-xs text-slate-400 text-center">{uiLanguage === 'en' ? 'No options available' : '无可选选项'}</div>
                ) : (
                  optionGroups.map((group) => (
                    <div key={group.items[0].index} role={group.label ? 'group' : 'presentation'} aria-label={group.label}>
                      {group.label && (
                        <div aria-hidden="true" className="px-2.5 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                          {group.label}
                        </div>
                      )}
                      {group.items.map(({ option, index: idx }) => {
                    const isSelected = option.value === value;
                    const isActive = idx === activeIndex && !option.disabled;
                    const isBlankOption = !option.label || option.label.trim() === '';
                    return (
                      <button
                        key={option.value || idx}
                        type="button"
                        role="option"
                        id={optionId(idx)}
                        tabIndex={-1}
                        aria-selected={isSelected}
                        aria-disabled={option.disabled || undefined}
                        aria-label={isBlankOption ? (uiLanguage === 'en' ? 'No selection' : '未选择') : undefined}
                        data-selected={isSelected}
                        data-active={isActive}
                        disabled={option.disabled}
                        onPointerDown={(event) => {
                          // Keep DOM focus on the combobox for mouse selection;
                          // do not cancel touch panning in the scroll surface.
                          if (event.pointerType === 'mouse') event.preventDefault();
                        }}
                        onClick={() => commitOption(idx)}
                        className={`
                          w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg
                          transition-colors duration-100 text-left cursor-pointer min-h-8 touch-manipulation
                          ${isActive ? 'ring-2 ring-inset ring-indigo-500 dark:ring-indigo-400' : ''}
                          ${option.disabled ? 'opacity-40 cursor-not-allowed bg-transparent' : ''}
                          ${
                            isSelected
                              ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-900 dark:text-indigo-300 font-bold'
                              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                          }
                        `}
                      >
                        <span className="flex items-center gap-2 truncate pr-2 min-h-[1.125rem]">
                          {option.icon && <span aria-hidden="true" className="shrink-0">{option.icon}</span>}
                          <span className="truncate">
                            {isBlankOption ? (
                              <span className="text-transparent select-none inline-block w-4">&nbsp;</span>
                            ) : (
                              option.label
                            )}
                          </span>
                        </span>
                        {isSelected && (
                          <Check aria-hidden="true" className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 ml-1" />
                        )}
                      </button>
                    );
                  })}
                    </div>
                  ))
                )}
                </div>
              </motion.div>
            ) : null,
          document.body
        )}
    </div>
  );
};
