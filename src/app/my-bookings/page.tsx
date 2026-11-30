"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import axios from "axios";
import { authHeader } from "@/app/Auth/AuthHeader/authHeader";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import LoadingComponent from "@/components/Loading/LoadingComponent";
import { CalendarDays, Users, CreditCard, ChevronRight, BedDouble, Clock } from "lucide-react";
import dayjs from "dayjs";
import ModalLayout from "@/components/ModelLayout/Modellayout";
import LoginRegistrationModel from "@/components/LoginRegModel/LoginRegistrationModel";

interface Booking {
    _id: string;
    room_id: string;
    hotel_id: string;
    check_in_date: string;
    check_out_date: string;
    total_guests: number;
    adults?: number;
    children?: number;
    total_price: number;
    payment_status: "pending" | "paid" | "failed";
    booking_status: "pending" | "confirmed" | "cancelled" | "completed";
    special_requests?: string;
    createdAt: string;
}

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
    confirmed: { label: "Confirmed", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-900/20" },
    pending:   { label: "Pending",   color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-900/20" },
    cancelled: { label: "Cancelled", color: "text-red-500 dark:text-red-400", bg: "bg-red-50 dark:bg-red-900/20" },
    completed: { label: "Completed", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" },
};

export default function MyBookingsPage() {
    const router = useRouter();
    const { user } = useSelector((state: RootState) => state.auth);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [loginOpen, setLoginOpen] = useState(false);

    const fetchBookings = async () => {
        setLoading(true);
        setError("");
        try {
            const { data } = await axios.get(
                `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/booking/my-bookings`,
                { headers: authHeader() }
            );
            setBookings(data.output > 0 ? data.jsonResponse : []);
        } catch {
            setError("Failed to load bookings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user?.id) { setLoginOpen(true); setLoading(false); return; }
        fetchBookings();
    }, [user?.id]);

    return (
        <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900 pt-24 pb-16 px-4">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
                    <p className="text-xs uppercase tracking-widest font-semibold text-[#C9A66B] mb-2">Your Account</p>
                    <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-[#103F36] dark:text-white">My Bookings</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">All your reservations in one place</p>
                </motion.div>

                {/* Loading */}
                {loading && <div className="flex justify-center py-20"><LoadingComponent /></div>}

                {/* Error */}
                {!loading && error && (
                    <div className="text-center py-16">
                        <p className="text-red-500 mb-4">{error}</p>
                        <button onClick={fetchBookings} className="text-sm text-[#C9A66B] underline">Try Again</button>
                    </div>
                )}

                {/* Empty state */}
                {!loading && !error && bookings.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center py-24 text-center"
                    >
                        <div className="w-20 h-20 rounded-full bg-[#103F36]/5 dark:bg-white/5 flex items-center justify-center mb-5">
                            <BedDouble className="w-9 h-9 text-[#C9A66B]" />
                        </div>
                        <h2 className="text-xl font-playfair font-bold text-gray-900 dark:text-white mb-2">No Bookings Yet</h2>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 max-w-xs">
                            You haven&apos;t made any reservations yet. Start exploring our rooms.
                        </p>
                        <button
                            onClick={() => router.push('/')}
                            className="bg-[#103F36] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#1a5c50] transition-all"
                        >
                            Explore Rooms
                        </button>
                    </motion.div>
                )}

                {/* Bookings list */}
                {!loading && !error && bookings.length > 0 && (
                    <div className="space-y-4">
                        {bookings.map((booking, i) => {
                            const nights = Math.max(dayjs(booking.check_out_date).diff(dayjs(booking.check_in_date), 'day'), 1);
                            const status = statusConfig[booking.booking_status] ?? statusConfig.pending;
                            const guestLabel = booking.adults
                                ? `${booking.adults} adult${booking.adults !== 1 ? 's' : ''}${booking.children ? `, ${booking.children} child${booking.children !== 1 ? 'ren' : ''}` : ''}`
                                : `${booking.total_guests} guest${booking.total_guests !== 1 ? 's' : ''}`;

                            return (
                                <motion.div
                                    key={booking._id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.06 }}
                                    className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-[#C9A66B]/30 transition-all duration-300 overflow-hidden"
                                >
                                    {/* Top bar */}
                                    <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 dark:border-slate-700/60">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                                            <span className="text-xs text-gray-400">{dayjs(booking.createdAt).format("DD MMM YYYY · hh:mm A")}</span>
                                        </div>
                                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status.color} ${status.bg}`}>
                                            {status.label}
                                        </span>
                                    </div>

                                    {/* Main content */}
                                    <div className="p-5">
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                                            <InfoCell icon={<CalendarDays className="w-3.5 h-3.5" />} label="Check-in"
                                                value={dayjs(booking.check_in_date).format("DD MMM YY")} />
                                            <InfoCell icon={<CalendarDays className="w-3.5 h-3.5" />} label="Check-out"
                                                value={dayjs(booking.check_out_date).format("DD MMM YY")} />
                                            <InfoCell icon={<Users className="w-3.5 h-3.5" />} label="Guests"
                                                value={guestLabel} />
                                            <InfoCell icon={<CreditCard className="w-3.5 h-3.5" />} label="Amount"
                                                value={`₹${booking.total_price?.toLocaleString('en-IN')}`}
                                                valueClass="text-[#C9A66B] font-bold" />
                                        </div>

                                        {/* Duration + Special requests */}
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-xs text-gray-400 dark:text-gray-500">
                                                {nights} night{nights !== 1 ? 's' : ''} · #{booking._id.slice(-8).toUpperCase()}
                                            </span>
                                            {booking.special_requests && (
                                                <span className="text-xs text-gray-500 dark:text-gray-400 italic truncate max-w-xs">
                                                    &quot;{booking.special_requests}&quot;
                                                </span>
                                            )}
                                            <button
                                                onClick={() => router.push(`/Room-details?room_id=${booking.room_id}`)}
                                                className="ml-auto flex items-center gap-1 text-xs text-[#103F36] dark:text-[#C9A66B] font-semibold hover:underline"
                                            >
                                                View Room <ChevronRight className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>

            <ModalLayout isOpen={loginOpen && !user?.id} onClose={setLoginOpen}>
                <LoginRegistrationModel onClose={() => setLoginOpen(false)} />
            </ModalLayout>
        </main>
    );
}

const InfoCell = ({ icon, label, value, valueClass = "" }: { icon: React.ReactNode; label: string; value: string; valueClass?: string }) => (
    <div>
        <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500 mb-1">
            {icon}
            <span className="text-xs uppercase tracking-wide">{label}</span>
        </div>
        <p className={`text-sm font-semibold text-gray-900 dark:text-white ${valueClass}`}>{value}</p>
    </div>
);
