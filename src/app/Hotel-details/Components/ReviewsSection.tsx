"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaRegStar } from "react-icons/fa6";
import { FaStarHalfAlt } from "react-icons/fa";
import StarRating from "@/components/Review/Rating";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import axios from "axios";
import { authHeader } from "@/app/Auth/AuthHeader/authHeader";
import { toast } from "react-toastify";
import ModalLayout from "@/components/ModelLayout/Modellayout";
import LoginRegistrationModel from "@/components/LoginRegModel/LoginRegistrationModel";
import Image from "next/image";
import noImage from "@/asset/no-image.jpg";

interface ReviewsSectionProps {
  hotel: any;
  hotelId: string;
}

export default function ReviewsSection({ hotel, hotelId }: ReviewsSectionProps) {
  const { user } = useSelector((state: RootState) => state.auth);
  const [reviews, setReviews] = useState<any[]>(hotel.reviews || []);
  const [rating, setRating] = useState<number>(hotel.hotelRating || hotel.rating || 0);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleReviewSubmit = async (newRating: number, comment: string) => {
    if (!user?.id) {
      setIsLoginOpen(true);
      return;
    }

    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/hotel/${hotelId}/review`,
        { userId: user.id, rating: newRating, comment },
        { headers: authHeader() }
      );

      if (data.output === 1) {
        const newReview = {
          ...data.jsonResponse,
          user_id: { name: user.name, profile_picture: user.profile_picture || null },
        };
        setReviews(prev => [newReview, ...prev]);
        setRating(prev => parseFloat(((prev * reviews.length + newRating) / (reviews.length + 1)).toFixed(1)));
        toast.success("Review submitted successfully!");
      } else {
        toast.error(data.message || "Failed to submit review");
      }
    } catch {
      toast.error("Failed to submit review");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 mb-10">
        <h2 className="text-3xl font-playfair font-bold text-primary-green dark:text-white">
          Guest Reviews & Ratings
        </h2>
        <div className="flex items-center gap-4 bg-gradient-to-br from-yellow-50 to-yellow-50/50 dark:from-slate-800/50 dark:to-slate-700/30 px-6 py-4 rounded-2xl border border-yellow-200 dark:border-slate-600/50 whitespace-nowrap">
          <p className="text-4xl font-playfair font-bold text-accent-gold">{rating.toFixed(1)}</p>
          <div>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="w-4 h-4 text-yellow-400" />
              ))}
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
            </p>
          </div>
        </div>
      </div>

      {/* 2-column: reviews + form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Reviews List */}
        <div className="lg:col-span-2">
          {reviews.length > 0 ? (
            <div className="space-y-5">
              {reviews.map((review: any, i: number) => (
                <motion.div
                  key={review._id || i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="p-4 md:p-5 border border-gray-200 dark:border-slate-700 rounded-xl shadow-sm bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900"
                >
                  <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-gray-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <Image
                        width={44}
                        height={44}
                        src={review.user_id?.profile_picture
                          ? `${process.env.NEXT_PUBLIC_IMAGE_URL}/${review.user_id.profile_picture}`
                          : noImage}
                        alt="User"
                        className="w-11 h-11 rounded-full object-cover border-2 border-accent-gold/20"
                      />
                      <div>
                        <p className="text-sm font-semibold capitalize text-primary-green dark:text-white">
                          {review.user_id?.name || "Guest"}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(review.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 bg-yellow-50 dark:bg-slate-700/30 px-2.5 py-1.5 rounded-lg">
                      {Array.from({ length: 5 }).map((_, j) =>
                        j + 1 <= Math.floor(review.rating) ? (
                          <FaStar key={j} className="text-accent-gold text-sm" />
                        ) : j + 0.5 === review.rating ? (
                          <FaStarHalfAlt key={j} className="text-accent-gold text-sm" />
                        ) : (
                          <FaRegStar key={j} className="text-gray-300 dark:text-gray-600 text-sm" />
                        )
                      )}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{review.comment}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-gradient-to-br from-gray-50 to-gray-50/50 dark:from-slate-800/50 dark:to-slate-800/30 rounded-3xl border-2 border-dashed border-gray-200 dark:border-slate-700">
              <div className="text-6xl mb-4">⭐</div>
              <p className="text-xl font-playfair font-bold text-gray-800 dark:text-gray-200 mb-2">No Reviews Yet</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs text-center">Be the first guest to share your experience at this wonderful hotel</p>
            </div>
          )}
        </div>

        {/* Review Form */}
        <div className="lg:col-span-1">
          <StarRating handleSubmit={handleReviewSubmit} />
        </div>
      </div>

      <ModalLayout isOpen={isLoginOpen} onClose={setIsLoginOpen}>
        <LoginRegistrationModel onClose={() => setIsLoginOpen(false)} />
      </ModalLayout>
    </div>
  );
}
