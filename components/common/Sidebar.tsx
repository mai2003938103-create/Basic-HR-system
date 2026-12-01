import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from '@/lib/router';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { visibleNav } from '../../lib/permissions';

/** Navigation list on the brand gradient: 8px rows; the current page is a translucent white row in full white text. */
export function SidebarNav({ can, collapsed = false, onNavigate, badges = {} }: { can: (p: string) => boolean; collapsed?: boolean; onNavigate?: () => void; badges?: Record<string, number> }) {
  const { t } = useTranslation();
  const items = visibleNav(can);
  const main = items.filter((i) => !i.section && i.key !== 'profile');
  const system = items.filter((i) => i.section === 'system');
  const tail = items.filter((i) => i.key === 'profile');

  const { pathname, search } = useLocation();
  const currentTab = new URLSearchParams(search).get('tab');
  // Groups the user opened by hand; a group is also open while one of its pages is shown.
  const [opened, setOpened] = useState<Record<string, boolean>>({});

  // Slightly shorter items on short screens (laptops at 125–150% scaling) so the whole menu usually fits.
  const row = 'flex h-9 shrink-0 items-center gap-3 rounded-sm px-3 text-label transition-colors focus-visible:outline-on-secondary [@media(max-height:760px)]:h-8';
  const idle = 'text-on-secondary-muted hover:bg-white/10 hover:text-on-secondary';
  const current = 'bg-white/15 font-semibold text-on-secondary';

  const link = (i: (typeof items)[number]) => {
    const children = collapsed ? [] : (i.children ?? []).filter((c) => !c.permission || can(c.permission));
    if (children.length) {
      const inside = pathname === i.to;
      const open = opened[i.key] ?? inside;
      const activeTab = inside ? (children.some((c) => c.tab === currentTab) ? currentTab : children[0].tab) : null;
      const subId = `nav-${i.key}-sub`;
      return (
        <div key={i.key} className="flex flex-col gap-0.5">
          <div className={cn('relative flex items-center rounded-sm', inside ? 'font-semibold text-on-secondary' : idle)}>
            <NavLink to={`${i.to}?tab=${children[0].tab}`} data-key={i.key} onClick={() => { setOpened((o) => ({ ...o, [i.key]: true })); onNavigate?.(); }} className={cn(row, 'flex-1 pr-10 hover:bg-white/10', inside && 'font-semibold text-on-secondary')} aria-current={undefined}>
              <i.icon className="size-5 shrink-0" aria-hidden />
              <span className="flex-1">{t(`nav.${i.key}`)}</span>
            </NavLink>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={subId}
              aria-label={t(open ? 'common.collapse' : 'common.expand', { name: t(`nav.${i.key}`) })}
              onClick={() => setOpened((o) => ({ ...o, [i.key]: !open }))}
              className="absolute right-1 grid size-7 place-items-center rounded-sm hover:bg-white/15 focus-visible:outline-on-secondary"
            >
              <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden />
            </button>
          </div>
          {open && (
            <ul id={subId} className="flex flex-col gap-0.5">
              {children.map((c) => (
                <li key={c.tab}>
                  <NavLink
                    to={`${i.to}?tab=${c.tab}`}
                    data-key={`${i.key}-${c.tab}`}
                    onClick={onNavigate}
                    aria-current={activeTab === c.tab ? 'page' : undefined}
                    className={cn(row, 'pl-11 text-body-sm', activeTab === c.tab ? current : idle)}
                  >
                    {t(`${i.key}.tabs.${c.tab}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    }
    return (
    <NavLink
      key={i.key}
      to={i.to}
      end={i.to === '/'}
      data-key={i.key}
      title={collapsed ? t(`nav.${i.key}`) : undefined}
      onClick={onNavigate}
      className={({ isActive }) => cn(row, collapsed && 'justify-center px-0', isActive ? current : idle)}
    >
      <span className="relative shrink-0">
        <i.icon className="size-5" aria-hidden />
        {collapsed && badges[i.key] ? <span aria-hidden className="absolute -right-1 -top-1 size-2.5 rounded-full bg-warning ring-2 ring-secondary" /> : null}
      </span>
      <span className={cn('flex-1', collapsed && 'sr-only')}>{t(`nav.${i.key}`)}</span>
      {badges[i.key] ? (
        <span className={cn('tabular rounded-pill bg-warning-tint px-2 text-caption text-warning-text', collapsed && 'sr-only')}>
          {badges[i.key]}<span className="sr-only"> {t('dashboard.waitingForYou')}</span>
        </span>
      ) : null}
    </NavLink>
    );
  };

  return (
    <nav aria-label={t('common.menu')} className="flex flex-col gap-0.5">
      {main.map(link)}
      {system.length > 0 && <div className={cn('px-3 pb-1 pt-3 text-caption text-on-secondary-muted', collapsed && 'sr-only')}>{t('nav.system')}</div>}
      {system.map(link)}
      {tail.length > 0 && <div className="my-2 h-px bg-white/15" />}
      {tail.map(link)}
    </nav>
  );
}

export function Brand({ collapsed = false }: { collapsed?: boolean }) {
  const { t } = useTranslation();
  return (
    <div className={cn('flex items-center gap-3 px-2 pb-4 pt-2 [@media(max-height:760px)]:pb-3 [@media(max-height:760px)]:pt-0', collapsed && 'justify-center px-0')}>
      <img src="/systory-logo.jpg" alt="Systory" className="size-9 shrink-0 rounded-sm bg-white object-contain" />
      {!collapsed && (
        <span className="min-w-0">
          <b className="block truncate text-body font-bold text-on-secondary">{t('nav.productName')}</b>
          <small className="block truncate text-caption font-normal text-on-secondary-muted">{t('nav.productTagline')}</small>
        </span>
      )}
    </div>
  );
}

/**
 * Desktop/tablet sidebar: full at ≥1024px, icons only 768–1023px, hidden below (drawer instead).
 * The brand stays put and only the menu scrolls, with a thin light scrollbar; reaching its end never scrolls the page,
 * and the current page's item is brought into view on navigation.
 */
export function Sidebar({ can, badges }: { can: (p: string) => boolean; badges?: Record<string, number> }) {
  const scroller = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    const active = [...(scroller.current?.querySelectorAll<HTMLElement>('[aria-current="page"]') ?? [])].find((el) => el.offsetParent !== null);
    active?.scrollIntoView?.({ block: 'nearest' });
  }, [pathname]);
  return (
    <aside className="sticky top-0 hidden print:!hidden h-screen shrink-0 flex-col bg-brand md:flex md:w-[72px] lg:w-[248px]">
      <div className="shrink-0 px-4 pt-4">
        <div className="lg:hidden"><Brand collapsed /></div>
        <div className="hidden lg:block"><Brand /></div>
      </div>
      <div ref={scroller} className="sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
        <div className="lg:hidden"><SidebarNav can={can} collapsed badges={badges} /></div>
        <div className="hidden lg:block"><SidebarNav can={can} badges={badges} /></div>
      </div>
    </aside>
  );
}
