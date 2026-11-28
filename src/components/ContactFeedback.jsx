import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Star, Send, CheckCircle, Pencil, Save, X } from 'lucide-react';

export default function ContactFeedback({ onAddReview, contactInfo, onUpdateContact, isAdmin }) {
  const [name, setName] = useState('');
  const [dish, setDish] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Admin Contact Editing State
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [editForm, setEditForm] = useState(contactInfo);

  useEffect(() => {
    setEditForm(contactInfo);
  }, [contactInfo]);

  const handleSaveContact = (e) => {
    e.preventDefault();
    onUpdateContact(editForm);
    setIsEditingContact(false);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    onAddReview({
      id: Date.now(),
      name: name.trim(),
      dish: dish.trim() || 'Signature Thali',
      rating,
      date: 'Just now',
      comment: comment.trim(),
    });

    setName('');
    setDish('');
    setRating(5);
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="py-20 bg-stone-100 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
            Visit &amp; Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-3">
            Contact Details &amp; Guest Feedback
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Reach out for reservations or share your dining experience—your feedback instantly appears in our live reviews!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Contact Details Card (Admin Editable) */}
          <div className="bg-stone-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-2xl font-bold">{contactInfo.name}</h3>
              {isAdmin && !isEditingContact && (
                <button
                  onClick={() => setIsEditingContact(true)}
                  className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold px-3.5 py-2 rounded-full cursor-pointer shrink-0"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit Contact
                </button>
              )}
            </div>

            {isEditingContact ? (
              <form onSubmit={handleSaveContact} className="space-y-4 mt-6">
                <div>
                  <label className="block text-xs text-stone-400 uppercase font-semibold mb-1">
                    Restaurant Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-400 uppercase font-semibold mb-1">
                    Address
                  </label>
                  <textarea
                    rows="2"
                    required
                    value={editForm.address}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-400 uppercase font-semibold mb-1">
                    Phone Numbers
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-400 uppercase font-semibold mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-400 uppercase font-semibold mb-1">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.hours}
                    onChange={(e) => setEditForm({ ...editForm, hours: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-sm cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditForm(contactInfo);
                      setIsEditingContact(false);
                    }}
                    className="inline-flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 font-semibold px-4 py-2.5 rounded-xl text-sm cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <p className="text-stone-400 text-sm mb-8">{contactInfo.tagline}</p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Restaurant Address</h4>
                      <p className="text-stone-300 text-sm mt-1 leading-relaxed">{contactInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Phone &amp; Reservations</h4>
                      <p className="text-stone-300 text-sm mt-1">{contactInfo.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Email</h4>
                      <p className="text-stone-300 text-sm mt-1">{contactInfo.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Opening Hours</h4>
                      <p className="text-stone-300 text-sm mt-1">{contactInfo.hours}</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Live Feedback Form */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-stone-200/90">
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Share Your Feedback</h3>
            <p className="text-stone-500 text-sm mb-6">
              Submit your review below and watch it appear live in the Reviews section above.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Thank you! Your review has been added to our Reviews section.</span>
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                    Favorite Dish Tried
                  </label>
                  <input
                    type="text"
                    value={dish}
                    onChange={(e) => setDish(e.target.value)}
                    placeholder="e.g., Zafrani Dum Biryani"
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                    Your Rating
                  </label>
                  <div className="flex items-center gap-1.5 h-[46px]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-stone-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                  Your Review *
                </label>
                <textarea
                  rows="4"
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about the food, ambience, and service..."
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold py-3.5 rounded-xl transition-all shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Post Review Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}