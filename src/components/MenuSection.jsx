import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus, Star, Flame, Pencil, Trash2, PlusCircle } from 'lucide-react';
import MenuFormModal from './MenuFormModal';

export default function MenuSection({
  menuItems,
  cart,
  onAddToCart,
  onUpdateQuantity,
  isAdmin,
  onSaveDish,
  onDeleteDish,
}) {
  const [dietFilter, setDietFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const categories = ['All', 'Starters', 'Main Course', 'Biryani & Rice', 'Breads', 'Desserts & Drinks'];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesDiet = dietFilter === 'all' || item.type === dietFilter;
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesDiet && matchesCategory && matchesSearch;
    });
  }, [menuItems, dietFilter, categoryFilter, searchQuery]);

  const getItemQuantity = (id) => {
    const found = cart.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const handleOpenCreate = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  return (
    <section id="menu" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
            Curated Flavors
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-4">
            Our Signature Menu
          </h2>
          <p className="text-stone-600">
            Filter by Pure Veg or Non-Veg, search your favorite dish, and add items directly to your cart.
          </p>

          {isAdmin && (
            <button
              onClick={handleOpenCreate}
              className="mt-5 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-full text-sm shadow-md cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Add New Dish (Admin)
            </button>
          )}
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-stone-200/80 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setDietFilter('all')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  dietFilter === 'all'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                All Dishes
              </button>

              <button
                onClick={() => setDietFilter('veg')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                  dietFilter === 'veg'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-emerald-50/60 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                <span className="w-4 h-4 rounded-sm border-2 border-current flex items-center justify-center bg-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                </span>
                Pure Veg
              </button>

              <button
                onClick={() => setDietFilter('non-veg')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                  dietFilter === 'non-veg'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-rose-50/60 text-rose-800 border-rose-200 hover:bg-rose-100'
                }`}
              >
                <span className="w-4 h-4 rounded-sm border-2 border-current flex items-center justify-center bg-white">
                  <span className="w-2 h-2 rounded-full bg-rose-600" />
                </span>
                Non-Veg
              </button>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search biryani, paneer, kebab..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => {
            const qty = getItemQuantity(item.id);
            const isVeg = item.type === 'veg';

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-stone-200">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1.5">
                    <span
                      className={`w-3.5 h-3.5 rounded-xs border-2 flex items-center justify-center ${
                        isVeg ? 'border-emerald-600' : 'border-rose-600'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                        }`}
                      />
                    </span>
                    <span
                      className={`text-[11px] font-bold uppercase ${
                        isVeg ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </div>

                  {item.bestseller && (
                    <div className="absolute top-3 right-3 bg-amber-500 text-stone-950 text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                      <Flame className="w-3 h-3" />
                      Bestseller
                    </div>
                  )}

                  {/* Admin Edit / Delete Overlay */}
                  {isAdmin && (
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="p-2 rounded-lg bg-stone-900/90 hover:bg-amber-500 text-white hover:text-stone-950 shadow-md cursor-pointer"
                        title="Edit Dish"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete "${item.name}" from the menu?`)) {
                            onDeleteDish(item.id);
                          }
                        }}
                        className="p-2 rounded-lg bg-rose-600/95 hover:bg-rose-700 text-white shadow-md cursor-pointer"
                        title="Delete Dish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                      <span>{item.category}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-stone-700">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {item.rating}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 mb-2">{item.name}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <div>
                      <span className="text-xs text-stone-400 block">Price</span>
                      <span className="text-xl font-bold text-stone-900">₹{item.price}</span>
                    </div>

                    {qty === 0 ? (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-amber-500 text-white hover:text-stone-950 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        Add to Cart
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-3 bg-amber-50 border border-amber-300 rounded-xl px-2.5 py-1.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, qty - 1)}
                          className="w-7 h-7 rounded-lg bg-white text-stone-800 hover:bg-amber-500 hover:text-white flex items-center justify-center shadow-xs cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold text-stone-900 text-sm min-w-[1.25rem] text-center">
                          {qty}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, qty + 1)}
                          className="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 hover:bg-amber-600 flex items-center justify-center shadow-xs cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <MenuFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={onSaveDish}
        editingItem={editingItem}
      />
    </section>
  );
}