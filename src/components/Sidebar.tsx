'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Profile } from '@/lib/types';

interface SidebarProps {
    profile: Profile | null;
    onSignOut: () => void;
}

const navItems = [
    { href: '/dashboard', icon: '🏠', label: 'Inicio' },
    { href: '/learn', icon: '🗺️', label: 'Aprender' },
    { href: '/profile', icon: '👤', label: 'Perfil' },
];

export default function Sidebar({ profile, onSignOut }: SidebarProps) {
    const pathname = usePathname();

    return (
        <motion.aside
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="fixed left-0 top-0 bottom-0 w-[240px] flex flex-col z-50"
            style={{
                background: 'var(--color-bg-secondary)',
                borderRight: '1px solid var(--color-border)',
            }}
        >
            {/* Logo */}
            <Link href="/dashboard" className="flex items-center gap-3 px-6 py-5 no-underline">
                <span className="text-2xl">🦙</span>
                <span
                    className="text-lg font-extrabold tracking-tight"
                    style={{ color: 'var(--color-primary)' }}
                >
                    DFuolingo
                </span>
            </Link>

            {/* Nav Items */}
            <nav className="flex-1 px-3 mt-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href} className="no-underline block">
                            <motion.div
                                className="flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-colors duration-200"
                                style={{
                                    background: isActive ? 'rgba(88, 204, 2, 0.12)' : 'transparent',
                                    color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                                    fontWeight: isActive ? 700 : 600,
                                }}
                                whileHover={{
                                    background: isActive
                                        ? 'rgba(88, 204, 2, 0.12)'
                                        : 'rgba(255, 255, 255, 0.05)',
                                    x: 4,
                                }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className="text-sm">{item.label}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="ml-auto w-2 h-2 rounded-full"
                                        style={{ background: 'var(--color-primary)' }}
                                    />
                                )}
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>

            {/* User section */}
            <div
                className="px-4 py-4 mx-3 mb-3 rounded-xl"
                style={{ background: 'var(--color-bg-card)' }}
            >
                {profile && (
                    <div className="flex items-center gap-3 mb-3">
                        <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                            style={{
                                background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent-blue))',
                            }}
                        >
                            {profile.full_name?.charAt(0)?.toUpperCase() || profile.username?.charAt(0)?.toUpperCase() || '🦙'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate">
                                {profile.full_name || profile.username || 'Estudiante'}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                Nivel {profile.level}
                            </p>
                        </div>
                    </div>
                )}
                <motion.button
                    onClick={onSignOut}
                    className="w-full py-2 rounded-lg text-xs font-bold transition-colors duration-200"
                    style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-muted)',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                    }}
                    whileHover={{
                        borderColor: 'var(--color-accent-red)',
                        color: 'var(--color-accent-red)',
                    }}
                    whileTap={{ scale: 0.97 }}
                >
                    Cerrar Sesión
                </motion.button>
            </div>
        </motion.aside>
    );
}
