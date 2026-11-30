"use client"

import React, { Suspense, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import axios from 'axios'
import { authHeader } from '../Auth/AuthHeader/authHeader'
import LoadingComponent from '@/components/Loading/LoadingComponent'
import { CalendarDays, Users, CreditCard, ArrowRight, Home, Sparkles } from 'lucide-react'
import dayjs from 'dayjs'

export interface BookingIF {
    _id: string;
    customer_id: string;
    room_id: string;
    hotel_id: string;
    check_in_date: string;
    check_out_date: string;
    total_guests: number;
    adults?: number;
    children?: number;
    total_price: number;
    razorpay_order_id: string;
    payment_status: "pending" | "paid" | "failed";
    booking_status: "pending" | "confirmed" | "cancelled";
    special_requests?: string;
    cancellation_reason?: string;
    createdAt: string;
    updatedAt: string;
}

const page = () => (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><LoadingComponent /></div>}>
        <SuccessComponent />
    </Suspense>
)
export default page

// Floating particle
const Particle = ({ x, y, delay, size }: { x: number; y: number; delay: number; size: number }) => (
    <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: Math.random() > 0.5 ? '#C9A66B' : '#103F36' }}
        initial={{ opacity: 0, scale: 0, y: 0 }}
        animate={{ opacity: [0, 1, 0], scale: [0, 1, 0.5], y: -120 }}
        transition={{ delay, duration: 2.2, ease: "easeOut" }}
    />
)

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 60 + Math.random() * 30,
    delay: Math.random() * 1.2,
    size: 4 + Math.random() * 8,
}))

const SuccessComponent = () => {
    const pageParams = useSearchParams()
    const router = useRouter()
    const booking_id = pageParams.get("booking_id")
    const [booking, setBooking] = useState<BookingIF | null>(null)
    const [room, setRoom] = useState<any | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const fetchData = async () => {
        if (!booking_id) { setLoading(false); return; }
        setLoading(true)
        try {
            const { data: bData } = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/booking/get-bookingbyId`,
                { bookingId: booking_id },
                { headers: authHeader() }
            )
            if (bData.output === 1) {
                setBooking(bData.jsonResponse)
                try {
                    const { data: rData } = await axios.post(
                        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/hotel-room/getSingleSearchRoom`,
                        { roomId: bData.jsonResponse.room_id },
                        { headers: authHeader() }
                    )
                    if (rData.output === 1) setRoom(rData.jsonResponse)
                } catch { /* non-fatal */ }
            } else {
                setError("Booking not found")
            }
        } catch {
            setError("Failed to fetch booking details")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { fetchData() }, [booking_id])

    if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingComponent /></div>

    const nights = booking
        ? Math.max(dayjs(booking.check_out_date).diff(dayjs(booking.check_in_date), 'day'), 1)
        : 0

    const guestLabel = booking?.adults
        ? `${booking.adults} Adult${booking.adults !== 1 ? 's' : ''}${booking.children ? ` · ${booking.children} Child${booking.children !== 1 ? 'ren' : ''}` : ''}`
        : `${booking?.total_guests ?? 1} Guest${(booking?.total_guests ?? 1) !== 1 ? 's' : ''}`

    return (
        <main className="min-h-screen w-full bg-gradient-to-br from-[#0a2a22] via-[#103F36] to-[#0a2a22] flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">

            {/* Background sparkle blobs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A66B]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#C9A66B]/8 rounded-full blur-3xl pointer-events-none" />

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {PARTICLES.map(p => <Particle key={p.id} {...p} />)}
            </div>

            {/* Hero text */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-10 relative z-10"
            >
                {/* Animated checkmark */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
                    className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/10 border-2 border-[#C9A66B]/40 mb-6 relative"
                >
                    <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-[#C9A66B]" />
                    <svg viewBox="0 0 52 52" className="w-12 h-12">
                        <motion.circle cx="26" cy="26" r="25" fill="none" stroke="#C9A66B" strokeWidth="2"
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.3 }} />
                        <motion.path fill="none" stroke="#C9A66B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                            d="M14 27 l9 9 l16-16"
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.7 }} />
                    </svg>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="text-[#C9A66B] text-xs uppercase tracking-[0.3em] font-semibold mb-3"
                >
                    Booking Confirmed
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="text-4xl sm:text-5xl font-playfair font-bold text-white mb-3"
                >
                    You&apos;re all set!
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                    className="text-white/50 text-sm"
                >
                    {room ? `${room.hotel_name} · Room ${room.room_number}` : 'Your stay is confirmed'}
                </motion.p>
            </motion.div>

            {/* Booking summary card */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl overflow-hidden">

                    {/* Amount banner */}
                    <div className="bg-[#C9A66B]/20 border-b border-white/10 px-6 py-5 flex items-center justify-between">
                        <div>
                            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Total Paid</p>
                            <p className="text-3xl font-playfair font-bold text-[#C9A66B]">
                                ₹{booking?.total_price?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                        <div className="text-right">
                            <span className="inline-flex items-center gap-1.5 bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                PAID
                            </span>
                            {booking && (
                                <p className="text-white/40 text-xs mt-2">#{booking._id.slice(-8).toUpperCase()}</p>
                            )}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="px-6 py-5 space-y-4">
                        <SummaryRow icon={<CalendarDays className="w-4 h-4" />} label="Check-in"
                            value={booking ? dayjs(booking.check_in_date).format("ddd, DD MMM YYYY") : "—"} />
                        <SummaryRow icon={<CalendarDays className="w-4 h-4" />} label="Check-out"
                            value={booking ? dayjs(booking.check_out_date).format("ddd, DD MMM YYYY") : "—"} />
                        <SummaryRow icon={<Users className="w-4 h-4" />} label="Guests" value={guestLabel} />
                        <SummaryRow icon={<CreditCard className="w-4 h-4" />} label="Duration"
                            value={`${nights} night${nights !== 1 ? 's' : ''}`} />

                        {/* Special requests */}
                        {booking?.special_requests && (
                            <div className="pt-3 border-t border-white/10">
                                <p className="text-white/40 text-xs uppercase tracking-widest mb-1.5">Special Requests</p>
                                <p className="text-white/70 text-sm italic">"{booking.special_requests}"</p>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    {error && (
                        <div className="px-6 pb-4 text-center">
                            <p className="text-red-400 text-xs mb-2">{error}</p>
                            <button onClick={fetchData} className="text-[#C9A66B] text-xs underline">Retry</button>
                        </div>
                    )}
                    <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={() => router.push('/')}
                            className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white py-3 px-5 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95"
                        >
                            <Home className="w-4 h-4" />
                            Home
                        </button>
                        <button
                            onClick={() => router.push('/my-bookings')}
                            className="flex-1 flex items-center justify-center gap-2 bg-[#C9A66B] hover:bg-[#b8955e] text-white py-3 px-5 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95"
                        >
                            My Bookings
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </main>
    )
}

const SummaryRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) => (
    <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-white/50">
            {icon}
            <span className="text-xs uppercase tracking-widest">{label}</span>
        </div>
        <span className="text-white text-sm font-semibold text-right">{value}</span>
    </div>
)
