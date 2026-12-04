import { useState, type ReactNode } from 'react';
import { IconButton } from '@/components/atoms/button/button';
import { Avatar } from '@/components/atoms/avatar/avatar';
import { Byline } from '@/components/molecules/byline/byline';
import { Disclosure } from '@/components/molecules/disclosure/disclosure';
import type { IconName } from '@/icons/icon-data';
import { Icon } from '@/components/atoms/icon/icon';
import { Heading } from '@/components/atoms/text/text';
import { NavLink } from '@/components/atoms/nav-link/nav-link';
import { Tooltip } from '@/components/atoms/tooltip/tooltip';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { Badge } from '@/components/atoms/badge/badge';

/**
 * `badge` names the item's state ("Planned"). A disabled item stays in the menu so the whole
 * structure is visible, says why in a tooltip and goes nowhere.
 */
export type SidebarItem = DisabledState & {
  href: string;
  label: string;
  current?: boolean;
  icon?: IconName;
  badge?: string;
};
export interface SidebarGroup {
  label: string;
  items: SidebarItem[];
}
export interface SidebarProps {
  label: string;
  groups: SidebarGroup[];
  brand?: ReactNode;
  footer?: ReactNode;
  profile?: { name: string; src?: string; meta?: ReactNode; href?: string };
  collapseLabel: string;
  expandLabel: string;
  /**
   * Each group folds under its label (Disclosure), so a long menu stays short. The group with
   * the current item opens by default and reopens when navigation moves into it.
   */
  collapsibleGroups?: boolean;
  className?: string;
}
function state(item: SidebarItem): DisabledState {
  return item.disabled
    ? { disabled: true, disabledReason: item.disabledReason }
    : { disabled: false };
}

export function Sidebar({
  label,
  groups,
  brand,
  footer,
  profile,
  collapseLabel,
  expandLabel,
  collapsibleGroups = false,
  className,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const currentGroup = groups.find((group) => group.items.some((item) => item.current))?.label;
  const [openGroups, setOpenGroups] = useState<string[]>(currentGroup ? [currentGroup] : []);
  // Navigating into a closed group opens it (state adjusted during render, not in an effect).
  const [seenGroup, setSeenGroup] = useState(currentGroup);
  if (currentGroup !== seenGroup) {
    setSeenGroup(currentGroup);
    if (currentGroup && !openGroups.includes(currentGroup))
      setOpenGroups([...openGroups, currentGroup]);
  }
  const renderItems = (group: SidebarGroup) => (
    <ul>
      {group.items.map((item) => (
        <li key={item.href}>
          {collapsed ? (
            <Tooltip content={item.label} kind="label">
              <NavLink
                {...state(item)}
                href={item.href}
                variant="pill"
                current={item.current}
                aria-label={item.badge ? `${item.label}, ${item.badge}` : item.label}
              >
                {item.icon ? <Icon name={item.icon} /> : item.label}
              </NavLink>
            </Tooltip>
          ) : (
            <NavLink
              {...state(item)}
              href={item.href}
              variant="pill"
              current={item.current}
              badge={item.badge ? <Badge variant="subtle">{item.badge}</Badge> : undefined}
            >
              {item.label}
            </NavLink>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <aside className={cn('w-sidebar', collapsed && 'w-sidebar--collapsed', className)}>
      <div className="w-sidebar__top">
        <nav aria-label={label}>
          <div className={cn('w-sidebar__brand', collapsed && 'w-sidebar__brand--collapsed')}>
            <span className="w-sidebar__brand-content">{brand}</span>
            <IconButton
              className="w-sidebar__collapse"
              icon={collapsed ? 'arrow-right' : 'arrow-left'}
              label={collapsed ? expandLabel : collapseLabel}
              onClick={() => setCollapsed(!collapsed)}
            />
          </div>
          {groups
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <section className="w-sidebar__group" key={group.label}>
                {collapsibleGroups && !collapsed ? (
                  <Disclosure
                    className="w-sidebar__disclosure"
                    headingLevel={2}
                    onOpenChange={(next) =>
                      setOpenGroups((open) =>
                        next ? [...open, group.label] : open.filter((name) => name !== group.label),
                      )
                    }
                    open={openGroups.includes(group.label)}
                    summary={group.label}
                  >
                    {renderItems(group)}
                  </Disclosure>
                ) : (
                  <>
                    {!collapsed && (
                      <Heading level={2} variant="label-sm">
                        {group.label}
                      </Heading>
                    )}
                    {renderItems(group)}
                  </>
                )}
              </section>
            ))}
        </nav>
      </div>
      {(profile || footer) && (
        <div className="w-sidebar__footer">
          {profile &&
            (collapsed ? (
              profile.src ? (
                <Avatar name={profile.name} src={profile.src} alt={profile.name} size="lg" />
              ) : (
                <Avatar name={profile.name} size="lg" />
              )
            ) : (
              <Byline {...profile} size="lg" />
            ))}
          {footer}
        </div>
      )}
    </aside>
  );
}
