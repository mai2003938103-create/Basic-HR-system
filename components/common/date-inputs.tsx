import { CalendarDays, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { todayLocal } from '../../lib/format';
import { fieldClass, Input } from '../ui/input';
import { FieldContext } from './FormField';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

// Browser date/month/time inputs follow the Windows or browser locale (e.g. US mm/dd/yyyy, 12-hour time),
// which the page cannot change. These inputs always show the system format: dd/mm/yyyy, Lao month names, 24-hour time.
// Values stay ISO (YYYY-MM-DD, YYYY-MM, HH:mm) and onChange keeps the input event shape, so callers read e.target.value.

type ChangeEvent = { target: { value: string; name?: string } };
interface BaseProps {
  value?: string;
  onChange?: (e: ChangeEvent) => void;
  onBlur?: () => void;
  name?: string;
  id?: string;
  className?: string;
  disabled?: boolean;
  placeholder?: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
  'aria-label'?: string;
}

/**
 * id / aria-invalid / aria-describedby from the surrounding FormField, overridden by any given directly (as SelectInput does).
 * FormField hands these to its direct child only, so a wrapper such as a react-hook-form Controller would otherwise drop them.
 */
function useFieldAria<T extends object>(own: T): T {
  const field = useContext(FieldContext);
  return { ...field, ...Object.fromEntries(Object.entries(own).filter(([, v]) => v !== undefined)) } as T;
}

const pad = (n: number) => String(n).padStart(2, '0');
const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

/** "2026-11-09" → "09/11/2026"; anything else → "". */
export const isoToDmy = (iso?: string | null) => (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}` : '');

function toIso(y: number, m: number, d: number) {
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > daysIn(y, m)) return null;
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** Reads dd/mm/yyyy (also d.m.yyyy, or a pasted ISO date). '' for empty, null while incomplete or invalid. */
export function parseDate(text: string): string | null {
  const s = text.trim();
  if (!s) return '';
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return toIso(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  return m ? toIso(+m[3], +m[2], +m[1]) : null;
}

/** Adds the slashes while typing digits: "0911" → "09/11/". Deleting is left alone. */
function maskDate(raw: string, prev: string) {
  if (raw.length < prev.length) return raw;
  if (/^\d{4}-/.test(raw)) return raw.slice(0, 10);
  const parts = raw.replace(/[^\d/]/g, '').split('/').slice(0, 3);
  if (parts.length === 1) {
    const d = parts[0].slice(0, 8);
    if (d.length < 2) return d;
    if (d.length < 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
    return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
  }
  const [dd, mm, yy] = [parts[0].slice(0, 2), parts[1]?.slice(0, 2), parts[2]?.slice(0, 4)];
  if (yy !== undefined) return `${dd}/${mm}/${yy}`;
  return mm.length === 2 ? `${dd}/${mm}/` : `${dd}/${mm}`;
}

const iconButton = 'absolute right-1 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-ink focus-visible:outline-2 focus-visible:outline-focus-ring disabled:pointer-events-none disabled:opacity-50';
const navButton = 'grid size-8 shrink-0 place-items-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-ink focus-visible:outline-2 focus-visible:outline-focus-ring disabled:pointer-events-none disabled:opacity-40';
const smallSelect = 'h-8 min-w-0 flex-1 rounded-sm border border-border bg-surface-card px-2 text-body-sm text-ink focus-visible:outline-2 focus-visible:outline-focus-ring';

function Calendar({ value, min, max, onPick, onClear }: { value?: string; min?: string; max?: string; onPick: (iso: string) => void; onClear: () => void }) {
  const { t } = useTranslation();
  const today = todayLocal();
  const start = value || (max && today > max ? max : min && today < min ? min : today);
  const [view, setView] = useState({ y: +start.slice(0, 4), m: +start.slice(5, 7) });
  const shift = (by: number) => setView((v) => { const n = v.y * 12 + (v.m - 1) + by; return { y: Math.floor(n / 12), m: (n % 12) + 1 }; });
  const lead = (new Date(Date.UTC(view.y, view.m - 1, 1)).getUTCDay() + 6) % 7; // weeks start on Monday
  const cells: (number | null)[] = [...Array<null>(lead).fill(null), ...Array.from({ length: daysIn(view.y, view.m) }, (_, i) => i + 1)];
  const thisYear = +today.slice(0, 4);
  const fromYear = min ? +min.slice(0, 4) : 1940;
  const toYear = max ? +max.slice(0, 4) : thisYear + 5;
  const years = Array.from({ length: Math.max(toYear, view.y) - Math.min(fromYear, view.y) + 1 }, (_, i) => Math.min(fromYear, view.y) + i);
  const inRange = (iso: string) => (!min || iso >= min) && (!max || iso <= max);

  return (
    <div className="w-[300px]">
      <div className="mb-2 flex items-center gap-1">
        <button type="button" className={navButton} aria-label={t('common.prevMonth')} onClick={() => shift(-1)}><ChevronLeft className="size-4" /></button>
        <select aria-label={t('common.month')} className={smallSelect} value={view.m} onChange={(e) => setView((v) => ({ ...v, m: +e.target.value }))}>
          {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{t(`common.months.m${i + 1}`)}</option>)}
        </select>
        <select aria-label={t('common.year')} className={cn(smallSelect, 'max-w-[84px]')} value={view.y} onChange={(e) => setView((v) => ({ ...v, y: +e.target.value }))}>
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <button type="button" className={navButton} aria-label={t('common.nextMonth')} onClick={() => shift(1)}><ChevronRight className="size-4" /></button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center" role="grid">
        {Array.from({ length: 7 }, (_, i) => <span key={i} className="truncate py-1 text-caption text-ink-muted">{t(`settings.days.d${i + 1}`)}</span>)}
        {cells.map((d, i) => {
          if (d === null) return <span key={`x${i}`} />;
          const iso = `${view.y}-${pad(view.m)}-${pad(d)}`;
          const selected = iso === value;
          return (
            <button
              key={iso}
              type="button"
              disabled={!inRange(iso)}
              aria-label={isoToDmy(iso)}
              aria-pressed={selected}
              onClick={() => onPick(iso)}
              className={cn(
                'tabular grid h-9 place-items-center rounded-sm text-body-sm focus-visible:outline-2 focus-visible:outline-focus-ring disabled:pointer-events-none disabled:opacity-30',
                selected ? 'bg-primary font-semibold text-on-primary' : 'hover:bg-surface-sunken',
                !selected && iso === today && 'font-semibold text-primary-hover ring-1 ring-inset ring-primary',
              )}
            >
              {d}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between border-t border-border pt-2">
        <button type="button" className="rounded-sm px-2 py-1 text-body-sm text-ink-muted hover:bg-surface-sunken" onClick={onClear}>{t('common.clear')}</button>
        <button type="button" disabled={!inRange(today)} className="rounded-sm px-2 py-1 text-body-sm font-medium text-primary-hover hover:bg-primary-tint disabled:opacity-40" onClick={() => onPick(today)}>{t('common.today')}</button>
      </div>
    </div>
  );
}

/** Date field: type dd/mm/yyyy or pick from the calendar. Value is YYYY-MM-DD or ''. */
export function DatePicker({ value = '', onChange, onBlur, name, min, max, className, disabled, placeholder, autoComplete, ...own }: BaseProps & { min?: string; max?: string; autoComplete?: string }) {
  const { t } = useTranslation();
  const aria = useFieldAria(own);
  const [text, setText] = useState(isoToDmy(value));
  const [open, setOpen] = useState(false);
  // Follow outside changes (reset, filters cleared) without fighting what is being typed.
  useEffect(() => { setText((cur) => (parseDate(cur) === value ? cur : isoToDmy(value))); }, [value]);
  const emit = (v: string) => onChange?.({ target: { value: v, name } });
  return (
    <div className={cn('relative', className)}>
      <Input
        {...aria}
        name={name}
        inputMode="numeric"
        autoComplete={autoComplete ?? 'off'}
        maxLength={10}
        placeholder={placeholder ?? t('common.datePlaceholder')}
        disabled={disabled}
        value={text}
        className="tabular pr-10"
        onChange={(e) => {
          const next = maskDate(e.target.value, text);
          setText(next);
          const iso = parseDate(next);
          if (iso !== null && iso !== value) emit(iso);
        }}
        onBlur={() => {
          // An unfinished date goes back to the last valid one.
          setText(isoToDmy(parseDate(text) ?? value));
          onBlur?.();
        }}
      />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button type="button" disabled={disabled} className={iconButton} aria-label={t('common.openCalendar')}><CalendarDays className="size-4" /></button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-auto p-3">
          <Calendar value={value} min={min} max={max} onPick={(iso) => { setText(isoToDmy(iso)); emit(iso); setOpen(false); }} onClear={() => { setText(''); emit(''); setOpen(false); }} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

/** Month field showing "ພະຈິກ 2026"; value is YYYY-MM. */
export function MonthPicker({ value = '', onChange, name, min, max, className, disabled, placeholder, ...own }: BaseProps & { min?: string; max?: string }) {
  const { t } = useTranslation();
  const aria = useFieldAria(own);
  const [open, setOpen] = useState(false);
  const thisYear = +todayLocal().slice(0, 4);
  const [year, setYear] = useState(value ? +value.slice(0, 4) : thisYear);
  useEffect(() => { if (open) setYear(value ? +value.slice(0, 4) : thisYear); }, [open, value, thisYear]);
  const inRange = (ym: string) => (!min || ym >= min) && (!max || ym <= max);
  const label = value ? `${t(`common.months.m${+value.slice(5, 7)}`)} ${value.slice(0, 4)}` : '';
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" name={name} disabled={disabled} {...aria} className={cn(fieldClass, 'flex h-10 items-center justify-between gap-2 text-left', className)}>
          <span className={cn('truncate', !label && 'text-ink-muted')}>{label || placeholder || t('common.choose')}</span>
          <CalendarDays className="size-4 shrink-0 text-ink-muted" aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[280px] p-3">
        <div className="mb-2 flex items-center justify-between">
          <button type="button" className={navButton} aria-label={t('common.prevYear')} disabled={!!min && year <= +min.slice(0, 4)} onClick={() => setYear((y) => y - 1)}><ChevronLeft className="size-4" /></button>
          <span className="tabular text-label">{year}</span>
          <button type="button" className={navButton} aria-label={t('common.nextYear')} disabled={!!max && year >= +max.slice(0, 4)} onClick={() => setYear((y) => y + 1)}><ChevronRight className="size-4" /></button>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, i) => {
            const ym = `${year}-${pad(i + 1)}`;
            const selected = ym === value;
            return (
              <button key={ym} type="button" disabled={!inRange(ym)} aria-pressed={selected} onClick={() => { onChange?.({ target: { value: ym, name } }); setOpen(false); }}
                className={cn('rounded-sm px-1 py-2 text-body-sm focus-visible:outline-2 focus-visible:outline-focus-ring disabled:pointer-events-none disabled:opacity-30', selected ? 'bg-primary font-semibold text-on-primary' : 'hover:bg-surface-sunken')}>
                {t(`common.months.m${i + 1}`)}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Reads "8:30", "0830" or "08:30" as 24-hour time; '' for empty, null while incomplete or invalid. */
export function parseTime(text: string): string | null {
  const s = text.trim();
  if (!s) return '';
  const m = s.match(/^(\d{1,2}):?(\d{2})$/);
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return `${pad(+m[1])}:${m[2]}`;
}

/** 24-hour time field (HH:mm), whatever the computer's clock format. */
export function TimeInput({ value = '', onChange, onBlur, name, className, disabled, placeholder, ...own }: BaseProps) {
  const aria = useFieldAria(own);
  const [text, setText] = useState(value);
  useEffect(() => { setText((cur) => (parseTime(cur) === value ? cur : value)); }, [value]);
  return (
    <div className={cn('relative', className)}>
      <Input
        {...aria}
        name={name}
        inputMode="numeric"
        autoComplete="off"
        maxLength={5}
        placeholder={placeholder ?? '00:00'}
        disabled={disabled}
        value={text}
        className="tabular pr-10"
        onChange={(e) => {
          let next = e.target.value.replace(/[^\d:]/g, '');
          if (next.length > text.length && /^\d{2}$/.test(next)) next += ':';
          setText(next);
          const v = parseTime(next);
          if (v !== null && v !== value && (v === '' || next.length >= 4)) onChange?.({ target: { value: v, name } });
        }}
        onBlur={() => { setText(parseTime(text) ?? value); onBlur?.(); }}
      />
      <Clock className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden />
    </div>
  );
}
