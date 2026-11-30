"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import axios from "axios";
import { authHeader } from "@/app/Auth/AuthHeader/authHeader";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import LoadingComponent from "@/components/Loading/LoadingComponent";
import { Heart, BedDouble, Building2 } from "lucide-react";
import HotelCard from "@/components/Card/HotelCard";
import ModalLayout from "@/components/ModelLayout/Modellayout";
import LoginRegistrationModel from "@/components/LoginRegModel/LoginRegistrationModel";
import SearchCard from "@/components/Card/SearchCard";
import { SearchRoomIF } from "@/app/SearchResult/page";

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
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {hotels.map((item, i) => (
                                    <motion.div
                                        key={item._id}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <HotelCard hotel={{ ...item.hotel_id, is_shortlisted: true }} />
                                    </motion.div>
                                ))}
                            </div>
                        )
                )}

                {/* Rooms tab */}
                {!loading && tab === "rooms" && (
                    rooms.length === 0
                        ? <EmptyState type="rooms" onExplore={() => router.push('/')} />
                        : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {rooms.map((item, i) => {
                                    const r = item.room_id;
                                    // Map to SearchRoomIF shape
                                    const roomCard: SearchRoomIF = {
                                        _id: r._id,
                                        hotel_id: item.hotel_id?._id || "",
                                        room_type: r.room_type,
                                        price_per_night: r.price_per_night,
                                        max_occupancy: r.max_occupancy || 1,
                                        image: r.room_images?.[0] || null,
                                        amenities: r.amenities || null,
                                        bed_type: "",
                                        rating: 0,
                                        is_shortlisted: true,
                                        check_in_time: "",
                                        check_out_time: "",
                                    };
                                    return (
                                        <motion.div
                                            key={item._id}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                        >
                                            <SearchCard room={roomCard} />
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
