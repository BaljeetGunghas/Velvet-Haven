"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import axios from "axios";
import Image from "next/image";
import { authHeader } from "@/app/Auth/AuthHeader/authHeader";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import LoadingComponent from "@/components/Loading/LoadingComponent";
import { Heart, Star, MapPin, BedDouble, Users, ArrowRight, Building2 } from "lucide-react";
import noImage from "@/asset/no-image.jpg";
import ModalLayout from "@/components/ModelLayout/Modellayout";
import LoginRegistrationModel from "@/components/LoginRegModel/LoginRegistrationModel";

interface ShortlistedHotel {
    _id: string;
    hotel_id: {
        _id: string;
        name: string;
        hotel_image?: string[];
        rating?: number;
        city?: string;
        address?: string;
        description?: string;
    };
}

interface ShortlistedRoom {
    _id: string;
    hotel_id: { _id: string; name: string; city?: string };
    room_id: {
        _id: string;
        room_type: string;
        room_number: string;
        price_per_night: number;
        room_images?: string[];
        max_occupancy?: number;
        hotel_name?: string;
        amenities?: string[];
    };
}

type Tab = "hotels" | "rooms";

export default function MyShortlistPage() {
    const router = useRouter();
    const { user } = useSelector((state: RootState) => state.auth);
    const [tab, setTab] = useState<Tab>("hotels");
    const [hotels, setHotels] = useState<ShortlistedHotel[]>([]);
    const [rooms, setRooms] = useState<ShortlistedRoom[]>([]);
    const [loading, setLoading] = useState(true);
    const [loginOpen, setLoginOpen] = useState(false);

    const fetchShortlist = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(
                `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/user/my-shortlist`,
                { headers: authHeader() }
            );
            if (data.output === 1) {
                setHotels(data.jsonResponse.hotels || []);
                setRooms(data.jsonResponse.rooms || []);
            }
        } catch {
            /* silent */
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user?.id) { setLoginOpen(true); setLoading(false); return; }
        fetchShortlist();
    }, [user?.id]);

    return (
        <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900 pt-24 pb-16 px-4">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                    <p className="text-xs uppercase tracking-widest font-semibold text-[#C9A66B] mb-2">Your Favourites</p>
                    <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-[#103F36] dark:text-white">My Shortlist</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Hotels and rooms you&apos;ve saved</p>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 p-1 bg-gray-100 dark:bg-slate-800 rounded-xl w-fit">
                    {(["hotels", "rooms"] as Tab[]).map(t => (
                        <button
                            key={t}
                            onClick={() => setTab(t)}
                            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                                tab === t
                                    ? "bg-white dark:bg-slate-700 text-[#103F36] dark:text-white shadow-sm"
                                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                            }`}
                        >
                            {t === "hotels" ? <Building2 className="w-4 h-4" /> : <BedDouble className="w-4 h-4" />}
                            {t === "hotels" ? `Hotels (${hotels.length})` : `Rooms (${rooms.length})`}
                        </button>
                    ))}
                </div>

                {/* Loading */}
                {loading && <div className="flex justify-center py-20"><LoadingComponent /></div>}

                {/* Hotels tab */}
                {!loading && tab === "hotels" && (
                    hotels.length === 0
                        ? <EmptyState type="hotels" onExplore={() => router.push('/')} />
                        : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {hotels.map((item, i) => {
                                    const h = item.hotel_id;
                                    const img = h.hotel_image?.[0];
                                    return (
                                        <motion.div
                                            key={item._id}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="group bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-lg hover:border-[#C9A66B]/30 transition-all duration-300 cursor-pointer"
                                            onClick={() => router.push(`/Hotel-details?hotel_id=${h._id}`)}
                                        >
                                            {/* Image */}
                                            <div className="relative h-44 overflow-hidden">
                                                <Image
                                                    src={img ? `${process.env.NEXT_PUBLIC_IMAGE_URL}/${img}` : noImage}
                                                    alt={h.name}
                                                    fill className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                                                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                                                </div>
                                                {h.rating && (
                                                    <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                                        <Star className="w-3 h-3 text-[#C9A66B] fill-[#C9A66B]" />
                                                        {h.rating.toFixed(1)}
                                                    </div>
                                                )}
                                            </div>
                                            {/* Info */}
                                            <div className="p-4">
                                                <h3 className="font-playfair font-bold text-gray-900 dark:text-white text-base mb-1 truncate">{h.name}</h3>
                                                {h.city && (
                                                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-3">
                                                        <MapPin className="w-3 h-3 flex-shrink-0" />
                                                        <span className="truncate">{h.city}</span>
                                                    </div>
                                                )}
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-gray-400 dark:text-gray-500">View details</span>
                                                    <ArrowRight className="w-4 h-4 text-[#C9A66B]" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )
                )}

                {/* Rooms tab */}
                {!loading && tab === "rooms" && (
                    rooms.length === 0
                        ? <EmptyState type="rooms" onExplore={() => router.push('/')} />
                        : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {rooms.map((item, i) => {
                                    const r = item.room_id;
                                    const img = r.room_images?.[0];
                                    return (
                                        <motion.div
                                            key={item._id}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="group bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-lg hover:border-[#C9A66B]/30 transition-all duration-300 cursor-pointer"
                                            onClick={() => router.push(`/Room-details?roomId=${r._id}`)}
                                        >
                                            {/* Image */}
                                            <div className="relative h-44 overflow-hidden">
                                                <Image
                                                    src={img ? `${process.env.NEXT_PUBLIC_IMAGE_URL}/${img}` : noImage}
                                                    alt={r.room_type}
                                                    fill className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                                                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                                                </div>
                                                <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                                    Room {r.room_number}
                                                </div>
                                            </div>
                                            {/* Info */}
                                            <div className="p-4">
                                                <h3 className="font-playfair font-bold text-gray-900 dark:text-white text-base mb-1">{r.room_type}</h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 truncate">
                                                    {r.hotel_name || item.hotel_id?.name}
                                                    {item.hotel_id?.city ? ` · ${item.hotel_id.city}` : ""}
                                                </p>
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <span className="text-[#C9A66B] font-bold text-sm">₹{r.price_per_night?.toLocaleString('en-IN')}</span>
                                                        <span className="text-xs text-gray-400"> /night</span>
                                                    </div>
                                                    {r.max_occupancy && (
                                                        <div className="flex items-center gap-1 text-xs text-gray-400">
                                                            <Users className="w-3 h-3" /> {r.max_occupancy}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )
                )}
            </div>

            <ModalLayout isOpen={loginOpen && !user?.id} onClose={setLoginOpen}>
                <LoginRegistrationModel onClose={() => setLoginOpen(false)} />
            </ModalLayout>
        </main>
    );
}

const EmptyState = ({ type, onExplore }: { type: "hotels" | "rooms"; onExplore: () => void }) => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-24 text-center"
    >
        <div className="w-20 h-20 rounded-full bg-[#103F36]/5 dark:bg-white/5 flex items-center justify-center mb-5">
            <Heart className="w-9 h-9 text-[#C9A66B]" />
        </div>
        <h2 className="text-xl font-playfair font-bold text-gray-900 dark:text-white mb-2">
            No {type === "hotels" ? "Hotels" : "Rooms"} Saved
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 max-w-xs">
            Browse and tap the heart icon on any {type === "hotels" ? "hotel" : "room"} to save it here.
        </p>
        <button
            onClick={onExplore}
            className="bg-[#103F36] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#1a5c50] transition-all"
        >
            Explore {type === "hotels" ? "Hotels" : "Rooms"}
        </button>
    </motion.div>
);
