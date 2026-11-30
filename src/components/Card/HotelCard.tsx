"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";
import { IoIosArrowRoundForward } from "react-icons/io";
import Link from "next/link";
import { FaHeart, FaStar, FaRegStar } from "react-icons/fa6";
import { FaStarHalfAlt } from "react-icons/fa";
import { MapPin } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import ModalLayout from "../ModelLayout/Modellayout";
import LoginRegistrationModel from "../LoginRegModel/LoginRegistrationModel";
import noImage from "@/asset/no-image.jpg";
import axios from "axios";
import { authHeader } from "@/app/Auth/AuthHeader/authHeader";
import { toast } from "react-toastify";

export interface HotelCardIF {
    _id: string;
    name: string;
    hotel_image?: string[];
    rating?: number;
    city?: string;
    address?: string;
    description?: string;
    is_shortlisted?: boolean;
}

interface HotelCardProps {
    hotel: HotelCardIF | null;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel }) => {
    const { user } = useSelector((state: RootState) => state.auth);
    const [isShortlisted, setIsShortlisted] = useState<boolean>(hotel?.is_shortlisted || false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    const handleShortlist = async () => {
        if (!user?.id) { setIsLoginOpen(true); return; }
        setIsShortlisted(prev => !prev);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/hotel/${hotel?._id}/shortlist`,
                {},
                { headers: authHeader() }
            );
            if (response.data.output !== 1) {
                setIsShortlisted(prev => !prev);
                toast.error(response.data.message || "Failed to shortlist hotel");
            }
        } catch {
            setIsShortlisted(prev => !prev);
            toast.error("Failed to shortlist hotel");
        }
    };

    const rating = hotel?.rating || 0;
    const image = hotel?.hotel_image?.[0];

    return (
        <>
            <motion.div
                whileHover={{ y: -12, scale: 1.04 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
            >
                <Card className="shadow-lg hover:shadow-3xl hover:shadow-accent-gold/50 rounded-3xl overflow-hidden bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-accent-gold/70 transition-all duration-300 group flex flex-col h-full">

                    {/* Image */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-50 h-64 md:h-72">
                        <Image
                            src={image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}/${image}` : noImage}
                            alt={hotel?.name || "Hotel"}
                            width={400}
                            height={250}
                            className={`w-full h-full object-contain transition-transform duration-700 group-hover:scale-115 ${image && 'object-cover'}`}
                            loading="lazy"
                        />

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Luxury badge */}
                        {rating >= 4.5 && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4 }}
                                className="absolute top-3 left-3 z-20"
                            >
                                <div className="bg-gradient-to-r from-accent-gold via-accent-gold to-accent-gold/90 text-white px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-md border border-accent-gold/50">
                                    ★ Luxury
                                </div>
                            </motion.div>
                        )}

                        {/* City badge */}
                        {hotel?.city && (
                            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-primary-green shadow-md border border-white/40 capitalize">
                                {hotel.city}
                            </div>
                        )}

                        {/* View button on hover */}
                        <Link
                            href={`/Hotel-details?hotel_id=${hotel?._id}`}
                            className="absolute bottom-3 right-3 bg-accent-gold text-white px-3.5 py-2 rounded-lg shadow-lg hover:bg-accent-gold/90 transition-all duration-300 flex items-center gap-1.5 font-semibold text-xs opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                        >
                            View
                            <IoIosArrowRoundForward className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    {/* Premium line */}
                    <div className="h-1 bg-gradient-to-r from-accent-gold/0 via-accent-gold/50 to-accent-gold/0" />

                    {/* Content */}
                    <CardContent className="py-5 px-4 relative flex-grow flex flex-col space-y-3">

                        {/* Name + heart */}
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                                <p className="text-xl font-playfair font-bold text-primary-green dark:text-white truncate capitalize">
                                    {hotel?.name}
                                </p>
                                {hotel?.city && (
                                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                        <MapPin className="w-3 h-3 flex-shrink-0" />
                                        <span className="capitalize truncate">{hotel.city}</span>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={handleShortlist}
                                className="bg-gradient-to-br from-accent-gold/15 to-accent-gold/5 p-2.5 rounded-full hover:from-accent-gold/30 hover:to-accent-gold/15 transition-all duration-300 border border-accent-gold/40 hover:border-accent-gold/60 hover:shadow-md flex-shrink-0"
                            >
                                <FaHeart className={`w-4 h-4 transition-all duration-300 ${isShortlisted ? 'text-accent-gold fill-accent-gold' : 'text-gray-400 dark:text-gray-500'}`} />
                            </button>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2 bg-yellow-50 dark:bg-slate-700/40 px-3 py-2 rounded-lg border border-yellow-100 dark:border-slate-600/30 w-fit">
                            <div className="flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => {
                                    if (i + 1 <= Math.floor(rating)) return <FaStar key={i} className="text-yellow-400 w-3.5 h-3.5" />;
                                    if (i < rating && rating % 1 !== 0) return <FaStarHalfAlt key={i} className="text-yellow-400 w-3.5 h-3.5" />;
                                    return <FaRegStar key={i} className="text-gray-300 dark:text-gray-600 w-3.5 h-3.5" />;
                                })}
                            </div>
                            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{rating.toFixed(1)}</span>
                        </div>

                        {/* Description snippet */}
                        {hotel?.description && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed flex-grow">
                                {hotel.description}
                            </p>
                        )}

                        {/* View Details button */}
                        <Link
                            href={`/Hotel-details?hotel_id=${hotel?._id}`}
                            className="w-full bg-gradient-to-r from-accent-gold to-accent-gold/90 text-white px-4 py-2.5 rounded-lg hover:shadow-lg hover:shadow-accent-gold/30 transition-all duration-300 flex items-center justify-center gap-2 font-semibold text-sm mt-auto"
                        >
                            View Details
                            <IoIosArrowRoundForward className="w-4 h-4" />
                        </Link>
                    </CardContent>
                </Card>
            </motion.div>

            <ModalLayout isOpen={isLoginOpen && !user?.id} onClose={setIsLoginOpen}>
                <LoginRegistrationModel onClose={() => setIsLoginOpen(false)} />
            </ModalLayout>
        </>
    );
};

export default HotelCard;
