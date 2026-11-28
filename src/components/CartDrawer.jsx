import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2, Receipt } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05); // 5% Restaurant GST
  const packingFee = subtotal > 0 ? 25 : 0;
  const grandTotal = subtotal + gst + packingFee;

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onClose();
    }, 3200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-950 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-bold text-lg leading-tight">Your Order Cart</h3>
              <p className="text-xs text-stone-400">OM CHANDU Restaurant</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {orderPlaced ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-stone-900 mb-2">Order Confirmed!</h4>
            <p className="text-stone-600 text-sm max-w-xs">
              Thank you for ordering from <strong>OM CHANDU Restaurant</strong>. Our chefs have started preparing your meal!
            </p>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-14 h-14 text-stone-300 mb-3" />
            <h4 className="text-lg font-bold text-stone-800">Your cart is empty</h4>
            <p className="text-sm text-stone-500 mt-1 mb-6">
              Add delicious Veg or Non-Veg dishes from our menu to view your total bill.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-amber-500 text-stone-950 font-semibold text-sm hover:bg-amber-600 cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200/80"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 w-3.5 h-3.5 rounded-xs border-2 flex items-center justify-center shrink-0 ${
                        item.type === 'veg' ? 'border-emerald-600' : 'border-rose-600'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.type === 'veg' ? 'bg-emerald-600' : 'bg-rose-600'
                        }`}
                      />
                    </span>
                    <div>
                      <h5 className="font-semibold text-stone-900 text-sm">{item.name}</h5>
                      <p className="text-xs text-stone-500 mt-0.5">
                        ₹{item.price} × {item.quantity} ={' '}
                        <span className="font-bold text-stone-800">₹{item.price * item.quantity}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-white border border-stone-200 rounded-lg px-1.5 py-1">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-stone-600 hover:text-stone-950 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-stone-600 hover:text-stone-950 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Billing Summary */}
            <div className="p-5 bg-stone-50 border-t border-stone-200 space-y-4">
              <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2 text-sm">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-400 pb-1 border-b border-stone-100">
                  <Receipt className="w-3.5 h-3.5" />
                  Bill Details
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Item Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>GST (5%)</span>
                  <span>₹{gst}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Packaging &amp; Handling</span>
                  <span>₹{packingFee}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-stone-900 pt-2 border-t border-stone-200">
                  <span>Grand Total</span>
                  <span className="text-amber-600">₹{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                Place Order • ₹{grandTotal}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
