"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { XCircle, ArrowLeft, Phone, RefreshCw } from 'lucide-react'

const page = () => {
    const router = useRouter()

    return (
        <main className="min-h-screen w-full bg-gradient-to-b from-white via-red-50/30 to-white dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900 flex items-center justify-center px-4 py-24">
            <div className="w-full max-w-lg mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl overflow-hidden"
                >
                    {/* Top accent bar */}
                    <div className="h-1.5 w-full bg-gradient-to-r from-red-400 via-red-500 to-red-400" />

                    <div className="p-8 sm:p-10 flex flex-col items-center text-center">
                        {/* Icon */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="relative mb-6"
                        >
                            <div className="w-24 h-24 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
                                <XCircle className="w-14 h-14 text-red-500" strokeWidth={1.5} />
                            </div>
                            {/* Pulse ring */}
                            <motion.div
                                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-0 rounded-full border-2 border-red-400"
                            />
                        </motion.div>

                        {/* Title */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <p className="text-xs uppercase tracking-widest font-semibold text-red-400 mb-2">Transaction Failed</p>
                            <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-3">
                                Payment Unsuccessful
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                                We were unable to process your payment. Your booking has not been confirmed and no amount has been charged.
                            </p>
                        </motion.div>

                        {/* Divider */}
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-slate-600 to-transparent my-8" />

                        {/* Possible reasons */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="w-full bg-red-50/60 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-2xl p-5 mb-8 text-left"
                        >
                            <p className="text-xs uppercase tracking-widest font-semibold text-gray-500 dark:text-gray-400 mb-3">Possible reasons</p>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                {[
                                    "Insufficient funds or card limit exceeded",
                                    "Card details entered incorrectly",
                                    "Payment session timed out",
                                    "Bank declined the transaction",
                                ].map((reason, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                                        {reason}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="w-full flex flex-col sm:flex-row gap-3"
                        >
                            <button
                                onClick={() => window.history.back()}
                                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#103F36] to-[#1a5c50] text-white py-3.5 px-6 rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-[#103F36]/20 transition-all duration-300 active:scale-95"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Try Again
                            </button>
                            <button
                                onClick={() => router.push('/')}
                                className="flex-1 flex items-center justify-center gap-2 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 py-3.5 px-6 rounded-xl font-semibold text-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-300 active:scale-95"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Go Home
                            </button>
                        </motion.div>

                        {/* Support */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-6 text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1.5"
                        >
                            <Phone className="w-3 h-3" />
                            Need help? Contact support at&nbsp;
                            <span className="text-[#C9A66B] font-medium">support@velvethaven.com</span>
                        </motion.p>
                    </div>
                </motion.div>
            </div>
        </main>
    )
}

export default page
