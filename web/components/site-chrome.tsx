import Link from 'next/link';
import { ArrowLeftRight } from 'lucide-react';

/**
 * Shared site chrome in the style of an Indian government portal:
 * dark navy utility bar, white header with serif brand, navy menu
 * bar and a dark navy footer. Plain borders, square corners,
 * no gradients or decorative effects.
 */

export function UtilityBar({ right }: { right?: React.ReactNode }) {
  return (
    <div className="bg-navy-dark text-[#d7e2ee] text-[12.5px]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-3 flex-wrap">
        <span>Mutual transfer platform for government employees</span>
        <span className="flex items-center gap-2">
          {right ?? (
            <>
              <span>हिन्दी</span>
              <span aria-hidden="true">|</span>
              <span className="text-white font-medium">English</span>
            </>
          )}
        </span>
      </div>
    </div>
  );
}

export function SiteHeader({
  actions,
  compact = false,
}: {
  actions?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <header className="bg-white border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3.5 flex-wrap">
        <Link href="/" className="flex items-center gap-3.5">
          <span className="w-[52px] h-[52px] rounded-full border-2 border-navy text-navy flex items-center justify-center shrink-0">
            <ArrowLeftRight className="w-5 h-5" />
          </span>
          <span>
            <span
              className={`block font-heading font-bold text-navy leading-tight ${
                compact ? 'text-[22px]' : 'text-[26px]'
              }`}
            >
              Seva Parivartan{' '}
              <span className="text-[19px] font-normal text-muted-foreground">
                · सेवा परिवर्तन
              </span>
            </span>
            <span className="block text-[13px] text-muted-foreground">
              Find a mutual transfer partner in your desired district
            </span>
          </span>
        </Link>
        {actions && <div className="ml-auto flex items-center gap-2.5">{actions}</div>}
      </div>
    </header>
  );
}

const MENU = [
  { href: '/', label: 'Home' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#who-can-use', label: 'Who can use' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/login', label: 'Sign in' },
];

export function MenuBar({ active = 'Home' }: { active?: string }) {
  return (
    <nav className="bg-navy">
      <div className="max-w-6xl mx-auto px-2 sm:px-4 flex flex-wrap">
        {MENU.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`px-4 py-2.5 text-sm text-white hover:bg-navy-dark ${
              item.label === active ? 'bg-saffron font-semibold hover:bg-saffron' : ''
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-dark text-[#c9d6e4] text-[13.5px]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <p className="text-white font-semibold">Seva Parivartan</p>
            <p>sevaparivartan.in</p>
          </div>
          <div className="flex gap-4">
            <Link href="/#how-it-works" className="text-white hover:underline">
              How it works
            </Link>
            <Link href="/#faq" className="text-white hover:underline">
              FAQ
            </Link>
            <Link href="/login" className="text-white hover:underline">
              Sign in
            </Link>
            <Link href="/register" className="text-white hover:underline">
              Register
            </Link>
          </div>
        </div>
        <p className="text-xs text-[#93a9bf] mt-4 max-w-3xl">
          This is not an official government website. Seva Parivartan only helps
          employees find each other; transfer decisions are taken by the
          respective departments as per their rules.
        </p>
      </div>
    </footer>
  );
}
