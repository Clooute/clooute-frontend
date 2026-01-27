'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  FlameIcon,
  BriefcaseIcon,
  UserIcon,
  WalletIcon,
} from './icons';

interface NavItemProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

const NavItem = ({ href, icon, label, isActive }: NavItemProps) => (
  <Link
    href={href}
    className={`flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-lg transition-colors duration-200
      ${isActive ? 'text-white' : 'text-[#71767B]'}
      hover:bg-[#1D1F23]`}
  >
    {icon}
    <span className="text-xs">{label}</span>
  </Link>
);

const BottomNav = () => {
  const pathname = usePathname();

  const navItems = [
    { href: '/home', icon: <HomeIcon size={24} />, label: 'Feed' },
    { href: '/trending', icon: <FlameIcon size={24} />, label: 'Trending' },
    { href: '/portfolio', icon: <BriefcaseIcon size={24} />, label: 'Portfolio' },
    { href: '/profile', icon: <UserIcon size={24} />, label: 'Profile' },
    { href: '/wallet', icon: <WalletIcon size={24} />, label: 'Wallet' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-[#2F3336] z-40">
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            icon={item.icon}
            label={item.label}
            isActive={pathname === item.href}
          />
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
