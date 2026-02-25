'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface XPGainProps {
    amount: number;
    trigger: boolean;
}

export default function XPGain({ amount, trigger }: XPGainProps) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (trigger && amount > 0) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [trigger, amount]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="fixed top-24 left-1/2 z-[90] -translate-x-1/2"
                    initial={{ opacity: 0, y: 30, scale: 0.5 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -40, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                >
                    <div
                        className="px-6 py-3 rounded-2xl flex items-center gap-2 font-black text-xl"
                        style={{
                            background: 'linear-gradient(135deg, rgba(255,200,0,0.2), rgba(255,150,0,0.15))',
                            border: '2px solid rgba(255, 200, 0, 0.4)',
                            color: 'var(--color-xp)',
                            backdropFilter: 'blur(12px)',
                        }}
                    >
                        <motion.span
                            animate={{ rotate: [0, 15, -15, 0] }}
                            transition={{ duration: 0.5 }}
                        >
                            ⚡
                        </motion.span>
                        +{amount} XP
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
