'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';

type AuthMode = 'login' | 'signup';

export default function AuthPage() {
    const [mode, setMode] = useState<AuthMode>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const supabase = createClient();

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            if (mode === 'signup') {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { full_name: fullName },
                        emailRedirectTo: `${window.location.origin}/auth/callback`,
                    },
                });
                if (error) throw error;
                setSuccess('¡Cuenta creada! Revisa tu email para confirmar tu cuenta.');
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                window.location.href = '/dashboard';
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ocurrió un error');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        setError(null);
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            if (error) throw error;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ocurrió un error');
            setLoading(false);
        }
    };

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0,
        }),
        center: { x: 0, opacity: 1 },
        exit: (direction: number) => ({
            x: direction < 0 ? 300 : -300,
            opacity: 0,
        }),
    };

    const direction = mode === 'login' ? -1 : 1;

    return (
        <div
            className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
            style={{ background: 'var(--color-bg)' }}
        >
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div
                    className="absolute top-[-30%] right-[-20%] w-[600px] h-[600px] rounded-full opacity-8"
                    style={{
                        background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)',
                    }}
                />
                <div
                    className="absolute bottom-[-30%] left-[-20%] w-[500px] h-[500px] rounded-full opacity-6"
                    style={{
                        background: 'radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)',
                    }}
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Logo */}
                <Link href="/" className="flex items-center justify-center gap-3 mb-8 no-underline">
                    <motion.span
                        className="text-5xl"
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                    >
                        🦙
                    </motion.span>
                    <span
                        className="text-3xl font-black tracking-tight"
                        style={{ color: 'var(--color-primary)' }}
                    >
                        DFuolingo
                    </span>
                </Link>

                {/* Card */}
                <div className="glass-card p-8">
                    {/* Mode Toggle */}
                    <div
                        className="flex rounded-xl overflow-hidden mb-8"
                        style={{ background: 'var(--color-bg)' }}
                    >
                        {(['login', 'signup'] as AuthMode[]).map((m) => (
                            <button
                                key={m}
                                onClick={() => {
                                    setMode(m);
                                    setError(null);
                                    setSuccess(null);
                                }}
                                className="flex-1 py-3 text-sm font-bold transition-all duration-300 relative"
                                style={{
                                    background: mode === m ? 'var(--color-primary)' : 'transparent',
                                    color: mode === m ? '#fff' : 'var(--color-text-muted)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontFamily: 'inherit',
                                }}
                            >
                                {m === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.form
                            key={mode}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            onSubmit={handleEmailAuth}
                            className="space-y-5"
                        >
                            {mode === 'signup' && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <label
                                        className="block text-sm font-bold mb-2"
                                        style={{ color: 'var(--color-text-secondary)' }}
                                    >
                                        Nombre completo
                                    </label>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="Tu nombre"
                                        required
                                        className="w-full px-4 py-3 rounded-xl text-white outline-none transition-all duration-200"
                                        style={{
                                            background: 'var(--color-bg)',
                                            border: '2px solid var(--color-border)',
                                            fontFamily: 'inherit',
                                        }}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor = 'var(--color-primary)')
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor = 'var(--color-border)')
                                        }
                                    />
                                </motion.div>
                            )}

                            <div>
                                <label
                                    className="block text-sm font-bold mb-2"
                                    style={{ color: 'var(--color-text-secondary)' }}
                                >
                                    Correo electrónico
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="tu@email.com"
                                    required
                                    className="w-full px-4 py-3 rounded-xl text-white outline-none transition-all duration-200"
                                    style={{
                                        background: 'var(--color-bg)',
                                        border: '2px solid var(--color-border)',
                                        fontFamily: 'inherit',
                                    }}
                                    onFocus={(e) =>
                                        (e.target.style.borderColor = 'var(--color-primary)')
                                    }
                                    onBlur={(e) =>
                                        (e.target.style.borderColor = 'var(--color-border)')
                                    }
                                />
                            </div>

                            <div>
                                <label
                                    className="block text-sm font-bold mb-2"
                                    style={{ color: 'var(--color-text-secondary)' }}
                                >
                                    Contraseña
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                    className="w-full px-4 py-3 rounded-xl text-white outline-none transition-all duration-200"
                                    style={{
                                        background: 'var(--color-bg)',
                                        border: '2px solid var(--color-border)',
                                        fontFamily: 'inherit',
                                    }}
                                    onFocus={(e) =>
                                        (e.target.style.borderColor = 'var(--color-primary)')
                                    }
                                    onBlur={(e) =>
                                        (e.target.style.borderColor = 'var(--color-border)')
                                    }
                                />
                            </div>

                            {/* Error / Success messages */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="px-4 py-3 rounded-xl text-sm font-semibold"
                                        style={{
                                            background: 'rgba(255, 75, 75, 0.15)',
                                            color: 'var(--color-accent-red)',
                                            border: '1px solid rgba(255, 75, 75, 0.3)',
                                        }}
                                    >
                                        {error}
                                    </motion.div>
                                )}
                                {success && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="px-4 py-3 rounded-xl text-sm font-semibold"
                                        style={{
                                            background: 'rgba(88, 204, 2, 0.15)',
                                            color: 'var(--color-primary)',
                                            border: '1px solid rgba(88, 204, 2, 0.3)',
                                        }}
                                    >
                                        {success}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.button
                                type="submit"
                                className="btn-primary w-full text-base"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={loading}
                                style={{ opacity: loading ? 0.7 : 1 }}
                            >
                                {loading
                                    ? '⏳ Cargando...'
                                    : mode === 'login'
                                        ? 'Iniciar Sesión'
                                        : 'Crear Cuenta'}
                            </motion.button>
                        </motion.form>
                    </AnimatePresence>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
                        <span className="text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                            O CONTINÚA CON
                        </span>
                        <div className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
                    </div>

                    {/* Google OAuth */}
                    <motion.button
                        onClick={handleGoogleLogin}
                        className="w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-3 transition-all duration-200"
                        style={{
                            background: 'var(--color-bg)',
                            border: '2px solid var(--color-border)',
                            color: 'var(--color-text-primary)',
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                        }}
                        whileHover={{
                            borderColor: 'var(--color-accent-blue)',
                            background: 'rgba(28, 176, 246, 0.08)',
                        }}
                        whileTap={{ scale: 0.98 }}
                        disabled={loading}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24">
                            <path
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                                fill="#4285F4"
                            />
                            <path
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                fill="#34A853"
                            />
                            <path
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                fill="#FBBC05"
                            />
                            <path
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                fill="#EA4335"
                            />
                        </svg>
                        Continuar con Google
                    </motion.button>
                </div>

                {/* Bottom tagline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-center mt-6 text-sm"
                    style={{ color: 'var(--color-text-muted)' }}
                >
                    Aprende Quechua Chanka de forma divertida 🦙
                </motion.p>
            </motion.div>
        </div>
    );
}
