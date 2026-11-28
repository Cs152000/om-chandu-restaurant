import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import ReviewsSection from './components/ReviewsSection';
import ContactFeedback from './components/ContactFeedback';
import Footer from './components/Footer';
import AdminLoginModal from './components/AdminLoginModal';
import { MENU_ITEMS, INITIAL_REVIEWS, INITIAL_CONTACT } from './data/menuData';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('om_chandu_admin') === 'true');
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem('om_chandu_menu');
    return saved ? JSON.parse(saved) : MENU_ITEMS;
  });

  const [contactInfo, setContactInfo] = useState(() => {
    const saved = localStorage.getItem('om_chandu_contact');
    return saved ? JSON.parse(saved) : INITIAL_CONTACT;
  });

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  useEffect(() => {
    localStorage.setItem('om_chandu_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('om_chandu_contact', JSON.stringify(contactInfo));
  }, [contactInfo]);

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    localStorage.setItem('om_chandu_admin', 'true');
  };

  const handleLogoutAdmin = () => {
    setIsAdmin(false);
    localStorage.removeItem('om_chandu_admin');
  };

  // Menu CRUD Handlers
  const handleSaveDish = (dish) => {
    setMenuItems((prev) => {
      const exists = prev.some((item) => item.id === dish.id);
      return exists
        ? prev.map((item) => (item.id === dish.id ? dish : item))
        : [dish, ...prev];
    });
  };

  const handleDeleteDish = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Cart Handlers
  const handleAddToCart = (dish) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveItem = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const handleClearCart = () => setCart([]);

  const handleAddReview = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navbar
        cartCount={totalItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        isAdmin={isAdmin}
        onOpenAdminLogin={() => setIsAdminModalOpen(true)}
        onLogoutAdmin={handleLogoutAdmin}
      />

      <main className="flex-1">
        <Hero />
        <MenuSection
          menuItems={menuItems}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          isAdmin={isAdmin}
          onSaveDish={handleSaveDish}
          onDeleteDish={handleDeleteDish}
        />
        <ReviewsSection reviews={reviews} />
        <ContactFeedback
          onAddReview={handleAddReview}
          contactInfo={contactInfo}
          onUpdateContact={setContactInfo}
          isAdmin={isAdmin}
        />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}