import { useEffect, useRef, type ReactNode } from 'react';
import { LuX } from 'react-icons/lu';
import { useLang } from '../../context/LanguageContext';
import { siteConfig } from '../../config/site.config';

/** Native <dialog>: focus trap, ESC, inert background and focus return come from the browser. */
export function Dialog({ open, onClose, label, className = '', children }: { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLang();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={`dialog ${className}`} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {open && (
        <div className="dialog__body">
          <button type="button" className="icon-btn dialog__close" onClick={onClose} aria-label={t(siteConfig.copy.close)}>
            <LuX />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
