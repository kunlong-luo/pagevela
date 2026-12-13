import type { RefObject } from 'react';
import { X, type LucideIcon } from 'lucide-react';
import { MobileSheetBackdrop } from '../ui/MobileSheetBackdrop';

interface MobileQuickAction {
  id: string;
  label: string;
  Icon: LucideIcon;
  fullWidth: boolean;
  onSelect: () => void;
}

interface MobileQuickActionsPanelProps {
  isEn: boolean;
  dialogRef: RefObject<HTMLDivElement | null>;
  actions: readonly MobileQuickAction[];
  onClose: () => void;
}

/** Branded mobile panel presentation; Header retains state, focus and action routing. */
export function MobileQuickActionsPanel({ isEn, dialogRef, actions, onClose }: MobileQuickActionsPanelProps) {
  return (
    <div
      className="md:hidden fixed inset-0 z-50 flex flex-col justify-end animate-in fade-in duration-200"
    >
      <MobileSheetBackdrop
        onClose={onClose}
        label={isEn ? 'Close quick actions backdrop' : '关闭快捷操作遮罩'}
        breakpoint="md"
      />
      <div
        ref={dialogRef}
        id="mobile-quick-actions"
        role="dialog"
        aria-modal="true"
        aria-label={isEn ? 'Quick Actions' : '快捷功能菜单'}
        className="relative z-[100] bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 rounded-t-3xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))] flex flex-col gap-3 shadow-2xl max-h-[82dvh] overflow-y-auto workspace-scrollbar overscroll-contain"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
          <span className="font-extrabold text-sm text-slate-900 dark:text-white">{isEn ? 'Quick Actions' : '快捷功能菜单'}</span>
          <button 
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close quick actions menu' : '关闭快捷功能菜单'}
            className="min-h-10 min-w-10 inline-flex items-center justify-center p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer rounded-xl active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
  
        <div className="grid grid-cols-2 gap-2" data-testid="mobile-quick-actions-grid">
          {actions.map(({ id, label, Icon, fullWidth, onSelect }) => (
            <button
              key={id}
              type="button"
              data-testid={`mobile-quick-action-${id}`}
              onClick={() => {
                onSelect();
                onClose();
              }}
              className={`h-14 min-w-0 inline-flex items-center justify-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-left text-xs font-bold text-slate-800 transition-colors hover:border-indigo-200 hover:bg-indigo-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-indigo-700 dark:hover:bg-slate-800 ${fullWidth ? 'col-span-2' : ''}`}
            >
              <Icon className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
              <span className="min-w-0 leading-snug">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
