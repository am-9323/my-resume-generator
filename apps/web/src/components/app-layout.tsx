import { NavLink, Outlet, ScrollRestoration } from 'react-router';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import { navigationItems } from '@/navigation';

export function AppLayout() {
  return (
    <div className="flex min-h-svh">
      <aside className="sticky top-0 h-svh w-56 shrink-0 overflow-y-auto border-r bg-sidebar p-3 text-sidebar-foreground">
        <p className="px-2 py-3 text-sm font-semibold">履歴書・職務経歴書</p>
        <nav aria-label="メインメニュー">
          <ul className="grid gap-1">
            {navigationItems.map(({ path, label, icon: Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2 rounded-md px-2 py-2 text-sm outline-none hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-sidebar-ring/50',
                      isActive &&
                        'bg-sidebar-primary font-medium text-sidebar-primary-foreground hover:bg-sidebar-primary',
                    )
                  }
                >
                  <Icon aria-hidden className="size-4 shrink-0" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 px-8 py-6">
        <div className="mx-auto max-w-4xl">
          <Outlet />
        </div>
      </main>
      <Toaster position="top-right" />
      <ScrollRestoration />
    </div>
  );
}
