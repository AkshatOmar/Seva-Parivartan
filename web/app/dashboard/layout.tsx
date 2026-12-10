'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { UtilityBar, SiteHeader, SiteFooter } from '@/components/site-chrome';
import { createClient } from '@/lib/supabase/client';

const nav = [
  { href: '/dashboard',             label: 'My matches' },
  { href: '/dashboard/connections', label: 'Connections' },
  { href: '/dashboard/profile',     label: 'My profile' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter();
  const pathname = usePathname();
  const [userEmail, setUserEmail]       = useState('');
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    // Read the current session once on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace('/login');
      } else {
        setUserEmail(session.user.email || '');
        setCheckingAuth(false);
      }
    });

    // Keep the UI in sync if the session changes (e.g. token refresh, sign-out)
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        router.replace('/login');
      }
    });

    return () => listener.subscription.unsubscribe();
  }, [router]);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    // The onAuthStateChange listener above will trigger the redirect.
  }

  // Show a minimal spinner while we verify the session to prevent flashing.
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <UtilityBar
        right={
          <>
            {userEmail && <span className="hidden sm:inline">{userEmail}</span>}
            <button
              id="signout-btn"
              onClick={logout}
              className="text-white hover:underline cursor-pointer"
            >
              Sign out
            </button>
          </>
        }
      />
      <SiteHeader compact />

      <div className="flex-1 w-full max-w-6xl mx-auto grid md:grid-cols-[210px_1fr]">
        {/* Side menu */}
        <aside className="bg-[#f1f4f8] border-b md:border-b-0 md:border-r border-border md:py-5 flex md:block overflow-x-auto">
          {nav.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`block px-5 py-2.5 text-[14.5px] whitespace-nowrap border-b-[3px] md:border-b-0 md:border-l-4 ${
                  isActive
                    ? 'bg-white border-saffron text-navy font-semibold'
                    : 'border-transparent text-[#333] hover:bg-[#e8edf3]'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </aside>

        {/* Page content */}
        <main className="px-4 sm:px-7 py-6 sm:py-7 min-w-0">{children}</main>
      </div>

      <SiteFooter />
    </div>
  );
}
