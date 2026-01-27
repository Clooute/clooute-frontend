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
    className={`flex items-center  gap-3 px-4 py-2.5 rounded-full transition-colors duration-200 group
      ${isActive ? 'font-bold' : 'font-normal'}
      hover:bg-[#1D1F23]`}
  >
    <span className={isActive ? 'text-white' : 'text-[#E7E9EA]'}>{icon}</span>
    <span className={`text-[17px] ${isActive ? 'text-white' : 'text-[#E7E9EA]'}`}>
      {label}
    </span>
  </Link>
);

interface SidebarProps {
  walletBalance?: string;
}

const Sidebar = ({ walletBalance = '0.00' }: SidebarProps) => {
  const pathname = usePathname();

  const navItems = [
    { href: '/home', icon: <HomeIcon size={22} />, label: 'Feed' },
    { href: '/trending', icon: <FlameIcon size={22} />, label: 'Trending' },
    { href: '/portfolio', icon: <BriefcaseIcon size={22} />, label: 'Portfolio' },
    { href: '/profile', icon: <UserIcon size={22} />, label: 'Profile' },
    { href: '/wallet', icon: <WalletIcon size={22} />, label: 'Wallet' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-[280px] min-h-screen px-3 py-4 border-r border-[#2F3336]">
      {/* Logo */}
      <div className="px-4 mb-6">
        <h1 className="text-2xl font-bold text-white">Cloute</h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            icon={item.icon}
            label={item.label}
            isActive={pathname === item.href}
          />
        ))}

        {/* Wallet Balance Pill */}
        <div className="flex items-center gap-2 px-4 py-2 mt-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1D1F23] rounded-full">
            <span className="text-sm text-[#71767B]">Balance:</span>
            <span className="text-sm font-bold text-[#00BA7C]">${walletBalance}</span>
          </div>
        </div>
      </nav>

      {/* Post Opinion Button */}
      <button className="w-full mt-4 py-3.5 px-6 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-bold text-lg rounded-full transition-colors duration-200">
        Post Opinion
      </button>
    </aside>
  );
};

export default Sidebar;
