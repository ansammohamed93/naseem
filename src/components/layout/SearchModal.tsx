import { useState } from 'react';
import { siteConfig } from '../../config/site.config';
import { useLang } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { usePerfumes } from '../../hooks';
import { Dialog } from '../modals/Dialog';

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();
  const { items } = usePerfumes();
  const { openScent } = useModal();
  const [q, setQ] = useState('');
  const c = siteConfig.copy;
  const needle = q.trim().toLowerCase();
  const found = items.filter((p) => [p.brand, p.name, ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(' ').toLowerCase().includes(needle)).slice(0, 8);
  return (
    <Dialog open={open} onClose={onClose} label={t(c.search)} className="search">
      <input className="field" autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(c.search)} aria-label={t(c.search)} />
      {found.length === 0 && <p className="muted">{t(c.noResults)}</p>}
      <ul className="menu__list">
        {found.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => { onClose(); openScent(p); }}>
              <span>{p.name}</span>
              <small>{p.brand}</small>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
