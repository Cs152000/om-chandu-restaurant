import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function ReviewsSection({ reviews }) {
  const averageRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <section id="reviews" className="py-20 bg-white border-t border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              Guest Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
              What Our Diners Say
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-2.5 rounded-2xl">
            <span className="text-2xl font-bold text-stone-900">{averageRating}</span>
            <div>
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs text-stone-600 font-medium">
                Based on {reviews.length} verified reviews
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between hover:border-amber-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-amber-500/30" />
                </div>

                <p className="text-stone-700 text-sm leading-relaxed mb-5">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200/70 flex items-center justify-between">
                <div>
                  <p className="font-bold text-stone-900 text-sm">{review.name}</p>
                  {review.dish && (
                    <p className="text-xs text-amber-700 font-medium">Tried: {review.dish}</p>
                  )}
                </div>
                <span className="text-xs text-stone-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
