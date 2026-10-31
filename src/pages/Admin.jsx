import React, { useState, useEffect } from 'react';
import { 
  Lock, LogOut, Plus, Search, Trash2, Edit3, Eye, ArrowUpRight, 
  Upload, Check, AlertCircle, Save, X, RefreshCw, Layers, ShieldCheck,
  FolderTree, Image as ImageIcon
} from 'lucide-react';

const CATEGORIES = [
  'Horse Rugs & Blankets',
  'Turnout Rugs',
  'Stable rugs',
  'Australian Check Rugs',
  'Excercise Sheet Rugs',
  'Mesh Rugs',
  'Fleece & Anti Pilling Rugs',
  'Horse Blazers',
  'Halters & Lead Ropes',
  'Equestrian Bags',
  'Saddle Pads',
  'Horse Boots & Bandages',
  'Bridles'
];

export default function Admin() {
  const [token, setToken] = useState('');
  const [passwordInput, setPasswordInput] = useState('Vicron #199562 Maddur');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState('products'); // 'products', 'categories', 'hero'
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingProduct, setEditingProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Handle Login
  const handleLogin = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem('vicron_admin_token', data.token);
        setToken(data.token);
      } else {
        setAuthError(data.error || 'Incorrect password');
      }
    } catch (err) {
      setAuthError('Connection error: ' + err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('vicron_admin_token');
    setToken('');
    setPasswordInput('Vicron #199562 Maddur');
  };

  // Fetch products
  const fetchProducts = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      if (data.products) {
        setProducts(data.products);
      }
    } catch (err) {
      showToast('Error loading products: ' + err.message, true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProducts();
    }
  }, [token]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  // Delete product
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setProducts(prev => prev.filter(p => p.id !== id));
        showToast('Product deleted successfully');
      } else {
        showToast('Failed to delete product', true);
      }
    } catch (err) {
      showToast('Error: ' + err.message, true);
    }
  };

  // Open Add/Edit Modal
  const openEditModal = (prod = null) => {
    if (prod) {
      setEditingProduct({
        id: prod.id,
        code: prod.code || '',
        name: prod.name || '',
        category: prod.category || 'Horse Boots & Bandages',
        subcategory: prod.subcategory || '',
        badge: prod.badge || '',
        image: prod.image || '',
        description: prod.description || '',
        features: prod.features ? prod.features.join('\n') : '',
        specs: prod.specs ? Object.entries(prod.specs).map(([k, v]) => `${k}: ${v}`).join('\n') : ''
      });
    } else {
      setEditingProduct({
        id: '',
        code: '',
        name: '',
        category: selectedCategory !== 'All' ? selectedCategory : 'Horse Boots & Bandages',
        subcategory: '',
        badge: '',
        image: '',
        description: '',
        features: '',
        specs: ''
      });
    }
    setIsModalOpen(true);
  };

  // Handle Image Upload
  const handleImageFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            filename: file.name,
            dataUrl: reader.result
          })
        });
        const data = await res.json();
        if (res.ok && data.url) {
          setEditingProduct(prev => ({ ...prev, image: data.url }));
          showToast('Image uploaded successfully!');
        } else {
          showToast(data.error || 'Upload failed', true);
        }
      } catch (err) {
        showToast('Upload error: ' + err.message, true);
      }
    };
    reader.readAsDataURL(file);
  };

  // Save Product (Add or Update)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct.name || !editingProduct.category) {
      alert('Please fill out Name and Category');
      return;
    }

    // Parse features and specs
    const featuresArr = editingProduct.features
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const specsObj = {};
    if (editingProduct.specs) {
      editingProduct.specs.split('\n').forEach(line => {
        const [k, ...v] = line.split(':');
        if (k && v.length) {
          specsObj[k.trim()] = v.join(':').trim();
        }
      });
    }

    const payload = {
      id: editingProduct.id || ('prod-' + Date.now()),
      code: editingProduct.code.trim(),
      name: editingProduct.name.trim(),
      category: editingProduct.category,
      subcategory: editingProduct.subcategory.trim() || undefined,
      badge: editingProduct.badge.trim() || undefined,
      image: editingProduct.image.trim() || '/assets/horse-boots-1.png',
      description: editingProduct.description.trim(),
      features: featuresArr.length ? featuresArr : undefined,
      specs: Object.keys(specsObj).length ? specsObj : undefined
    };

    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ product: payload })
      });
      if (res.ok) {
        setIsModalOpen(false);
        fetchProducts();
        showToast('Product saved and published to website!');
      } else {
        const err = await res.json();
        showToast(err.error || 'Failed to save', true);
      }
    } catch (err) {
      showToast('Error: ' + err.message, true);
    }
  };

  // Filtered Products
  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const q = search.toLowerCase();
    const matchesSearch = !q || 
      (p.name && p.name.toLowerCase().includes(q)) || 
      (p.code && p.code.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  // --- LOGIN VIEW ---
  if (!token) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', backgroundColor: '#0f1410' }}>
        <div style={{ width: '100%', maxWidth: '440px', backgroundColor: '#ffffff', borderRadius: '24px', padding: '42px 36px', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
              <img src="/assets/vicron-exact-logo-gold.png" alt="Vicron" style={{ height: '44px', width: 'auto' }} onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, margin: '0 0 6px 0', color: '#121512', letterSpacing: '-0.02em' }}>
              Vicron Overseas Admin
            </h1>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#666' }}>
              Enter password to access product management
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#333', marginBottom: '8px' }}>
                Admin Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoFocus
                  placeholder="Enter admin password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  style={{ width: '100%', padding: '13px 45px 13px 16px', backgroundColor: '#f8f7f4', border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '12px', fontSize: '1rem', outline: 'none', color: '#111' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#777', padding: '4px', display: 'flex', alignItems: 'center' }}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Eye size={18} />
                </button>
              </div>
            </div>

            {authError && (
              <div style={{ padding: '10px 14px', borderRadius: '10px', backgroundColor: '#fee2e2', color: '#b91c1c', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertCircle size={16} />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="btn-primary"
              style={{ padding: '14px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.96rem', fontWeight: 700 }}
            >
              <span>{authLoading ? 'Verifying...' : 'Connect to Admin Dashboard'}</span>
              <ArrowUpRight size={18} />
            </button>
          </form>

          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <a 
              href="/" 
              style={{ fontSize: '0.82rem', color: '#777', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              onMouseOver={(e) => e.target.style.color = '#111'}
              onMouseOut={(e) => e.target.style.color = '#777'}
            >
              ← Back to Vicron Overseas
            </a>
          </div>
        </div>
      </div>
    );
  }

  // --- DASHBOARD VIEW ---
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fbfbf9' }}>
      {/* Standalone Admin Header Bar */}
      <header style={{ backgroundColor: '#101511', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img src="/assets/vicron-exact-logo-gold.png" alt="Vicron" style={{ height: '32px', width: 'auto' }} onError={(e) => { e.target.style.display = 'none'; }} />
          <div>
            <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.05rem', letterSpacing: '0.02em', textTransform: 'uppercase' }}>
              Vicron Overseas
            </div>
            <div style={{ color: 'var(--accent-gold)', fontSize: '0.74rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Product Management Portal
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a
            href="/our-equipments?category=Horse+Boots"
            target="_blank"
            rel="noopener noreferrer"
            style={{ padding: '8px 14px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.08)', color: '#ffffff', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>View Live Catalog</span>
            <ArrowUpRight size={14} />
          </a>
          <button
            onClick={handleLogout}
            style={{ padding: '8px 14px', borderRadius: '10px', backgroundColor: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#fca5a5', fontSize: '0.82rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
          >
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div style={{ padding: '32px 20px 80px' }}>
        <div className="container" style={{ maxWidth: '1280px' }}>
        
        {/* Navigation Tabs Bar */}
        <div style={{ display: 'flex', gap: '10px', borderBottom: '1px solid rgba(0,0,0,0.08)', marginBottom: '28px', paddingBottom: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            onClick={() => setActiveTab('products')}
            style={{
              padding: '10px 20px',
              borderRadius: '12px',
              border: activeTab === 'products' ? 'none' : '1px solid rgba(0,0,0,0.08)',
              backgroundColor: activeTab === 'products' ? '#121512' : '#ffffff',
              color: activeTab === 'products' ? '#ffffff' : '#4b5563',
              fontWeight: 600,
              fontSize: '0.90rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: activeTab === 'products' ? '0 4px 14px rgba(0,0,0,0.15)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <Layers size={16} />
            <span>Product Management</span>
            <span style={{ fontSize: '0.74rem', padding: '2px 8px', borderRadius: '10px', backgroundColor: activeTab === 'products' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.06)', color: activeTab === 'products' ? '#ffffff' : '#374151', fontWeight: 700 }}>
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            style={{
              padding: '10px 20px',
              borderRadius: '12px',
              border: activeTab === 'categories' ? 'none' : '1px solid rgba(0,0,0,0.08)',
              backgroundColor: activeTab === 'categories' ? '#121512' : '#ffffff',
              color: activeTab === 'categories' ? '#ffffff' : '#4b5563',
              fontWeight: 600,
              fontSize: '0.90rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: activeTab === 'categories' ? '0 4px 14px rgba(0,0,0,0.15)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <FolderTree size={16} />
            <span>Category management</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontSize: '0.70rem', padding: '2px 8px', borderRadius: '10px', backgroundColor: activeTab === 'categories' ? '#dc2626' : '#fee2e2', color: activeTab === 'categories' ? '#ffffff' : '#b91c1c', fontWeight: 700 }}>
              <Lock size={10} />
              <span>Locked</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('hero')}
            style={{
              padding: '10px 20px',
              borderRadius: '12px',
              border: activeTab === 'hero' ? 'none' : '1px solid rgba(0,0,0,0.08)',
              backgroundColor: activeTab === 'hero' ? '#121512' : '#ffffff',
              color: activeTab === 'hero' ? '#ffffff' : '#4b5563',
              fontWeight: 600,
              fontSize: '0.90rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: activeTab === 'hero' ? '0 4px 14px rgba(0,0,0,0.15)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <ImageIcon size={16} />
            <span>Hero banner image updation</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontSize: '0.70rem', padding: '2px 8px', borderRadius: '10px', backgroundColor: activeTab === 'hero' ? '#dc2626' : '#fee2e2', color: activeTab === 'hero' ? '#ffffff' : '#b91c1c', fontWeight: 700 }}>
              <Lock size={10} />
              <span>Locked</span>
            </span>
          </button>
        </div>

        {/* TAB 1: PRODUCT MANAGEMENT */}
        {activeTab === 'products' && (
          <div>
            {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                Product Management
              </h1>
              <span style={{ backgroundColor: 'rgba(197, 146, 35, 0.15)', color: 'var(--accent-gold)', padding: '3px 10px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700 }}>
                {products.length} Products
              </span>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '0.90rem', color: 'var(--text-muted)' }}>
              Add, update or remove items on the live website. Changes publish immediately.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button
              onClick={() => openEditModal()}
              className="btn-primary"
              style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.92rem' }}
            >
              <Plus size={18} />
              <span>Add New Product</span>
            </button>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)', marginBottom: '24px', display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '260px' }}>
            <Search size={18} color="#888" />
            <input
              type="text"
              placeholder="Search product by name, code, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.95rem', backgroundColor: 'transparent' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ padding: '8px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4', fontSize: '0.88rem', outline: 'none', fontWeight: 500 }}
            >
              <option value="All">All Categories ({products.length})</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {cat} ({products.filter(p => p.category === cat).length})
                </option>
              ))}
            </select>
            <button
              onClick={fetchProducts}
              title="Refresh Products"
              style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: '#f8f7f4', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#555' }}
            >
              <RefreshCw size={16} className={loading ? 'spin-badge-anim' : ''} />
            </button>
          </div>
        </div>

        {/* Product Cards Table Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            Loading products...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '60px 20px', textAlign: 'center', border: '1px dashed rgba(0,0,0,0.15)' }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>
              No products found matching "{search || selectedCategory}"
            </p>
            <button onClick={() => openEditModal()} className="btn-primary" style={{ padding: '10px 20px' }}>
              Add First Product in this Category
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {filteredProducts.map(p => (
              <div
                key={p.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid rgba(0,0,0,0.08)',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
              >
                {/* Image & Badges */}
                <div style={{ position: 'relative', height: '200px', backgroundColor: '#f4f3ef', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src={p.image || '/assets/horse-boots-1.png'}
                    alt={p.name}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '8px' }}
                    onError={(e) => { e.currentTarget.src = '/assets/horse-boots-1.png'; }}
                  />
                  <div style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: 'rgba(18,21,18,0.85)', color: '#ffffff', padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 600 }}>
                    {p.code || 'NO-CODE'}
                  </div>
                  {p.badge && (
                    <div style={{ position: 'absolute', bottom: '10px', left: '10px', backgroundColor: 'rgba(255,255,255,0.92)', color: '#111', padding: '2px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600, border: '1px solid rgba(0,0,0,0.08)' }}>
                      {p.badge}
                    </div>
                  )}
                </div>

                {/* Body Details */}
                <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {p.category}
                    </span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', margin: '4px 0 8px', lineHeight: 1.3 }}>
                      {p.name}
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {p.description || 'No description provided.'}
                    </p>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                    <a
                      href={`/our-equipments?category=${encodeURIComponent(p.category)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.80rem', color: '#555', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', fontWeight: 600 }}
                    >
                      <span>View Live</span>
                      <ArrowUpRight size={13} />
                    </a>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => openEditModal(p)}
                        style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: '#f8f7f4', color: '#333', fontSize: '0.82rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
                      >
                        <Edit3 size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(p.id, p.name)}
                        style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid rgba(220,38,38,0.2)', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
          </div>
        )}

        {/* TAB 2: CATEGORY MANAGEMENT (LOCKED) */}
        {activeTab === 'categories' && (
          <div>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                    Category management
                  </h1>
                  <span style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <Lock size={12} />
                    <span>Locked</span>
                  </span>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: '0.90rem', color: 'var(--text-muted)' }}>
                  Manage storefront category taxonomy, filter hierarchies, and equipment routing.
                </p>
              </div>

              <button
                disabled
                style={{ padding: '10px 18px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: '#f3f4f6', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', cursor: 'not-allowed', fontWeight: 600 }}
              >
                <Lock size={15} />
                <span>Add New Category</span>
              </button>
            </div>

            {/* Lock Notice Banner */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px 26px', border: '1px solid #fecaca', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', marginBottom: '26px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Lock size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#991b1b' }}>
                    Category Management is Locked
                  </h3>
                  <span style={{ fontSize: '0.74rem', padding: '2px 8px', borderRadius: '6px', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: 700 }}>
                    Security Protected
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#4b5563', lineHeight: 1.55 }}>
                  Category taxonomy directly controls website routing, search parameters, and navigation menus. Modifying categories is currently locked by the administrator to prevent broken catalog indexes.
                </p>
              </div>
            </div>

            {/* Existing Categories Grid (Read-Only / Locked Display) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
              {CATEGORIES.map((cat, idx) => {
                const count = products.filter(p => p.category === cat).length;
                return (
                  <div 
                    key={cat} 
                    style={{ 
                      backgroundColor: '#ffffff', 
                      borderRadius: '16px', 
                      padding: '20px', 
                      border: '1px solid rgba(0,0,0,0.08)', 
                      boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                      position: 'relative'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(197, 146, 35, 0.12)', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                        {(idx + 1).toString().padStart(2, '0')}
                      </div>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', padding: '3px 8px', borderRadius: '6px', backgroundColor: '#f3f4f6', color: '#6b7280', fontWeight: 600 }}>
                        <Lock size={10} /> Locked
                      </span>
                    </div>
                    
                    <h4 style={{ margin: '0 0 6px 0', fontSize: '1rem', fontWeight: 700, color: '#111827' }}>
                      {cat}
                    </h4>
                    <p style={{ margin: '0 0 16px 0', fontSize: '0.82rem', color: '#6b7280' }}>
                      Live in catalog • {count} active {count === 1 ? 'product' : 'products'}
                    </p>

                    <div style={{ display: 'flex', gap: '8px', paddingTop: '12px', borderTop: '1px solid #f3f4f6' }}>
                      <button
                        disabled
                        style={{ flex: 1, padding: '7px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', color: '#9ca3af', fontSize: '0.80rem', fontWeight: 600, cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                      >
                        <Lock size={12} /> Edit
                      </button>
                      <button
                        disabled
                        style={{ flex: 1, padding: '7px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', color: '#9ca3af', fontSize: '0.80rem', fontWeight: 600, cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                      >
                        <Lock size={12} /> Reorder
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: HERO BANNER IMAGE UPDATION (LOCKED) */}
        {activeTab === 'hero' && (
          <div>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                    Hero banner image updation
                  </h1>
                  <span style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <Lock size={12} />
                    <span>Locked</span>
                  </span>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: '0.90rem', color: 'var(--text-muted)' }}>
                  Update homepage hero carousel slides, banner image assets, headlines, and call-to-action buttons.
                </p>
              </div>

              <button
                disabled
                style={{ padding: '10px 18px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: '#f3f4f6', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', cursor: 'not-allowed', fontWeight: 600 }}
              >
                <Lock size={15} />
                <span>Add New Slide</span>
              </button>
            </div>

            {/* Lock Notice Banner */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px 26px', border: '1px solid #fecaca', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', marginBottom: '26px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Lock size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#991b1b' }}>
                    Hero Banner Image Updation is Locked
                  </h3>
                  <span style={{ fontSize: '0.74rem', padding: '2px 8px', borderRadius: '6px', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: 700 }}>
                    Security Protected
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#4b5563', lineHeight: 1.55 }}>
                  Hero banner images are calibrated for high-resolution retina displays, mobile aspect ratios, and Core Web Vitals (LCP) performance. Modifying or replacing banner images is currently locked by the administrator.
                </p>
              </div>
            </div>

            {/* Current Hero Slides Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
              {[
                {
                  id: 1,
                  title: "High-Performance Equestrian Gear",
                  subtitle: "Engineered for elite equestrians worldwide. Crafted with precision in Kanpur, India.",
                  image: "/assets/hero-banner-main.png",
                  badge: "Slide 01 • Active"
                },
                {
                  id: 2,
                  title: "Custom OEM & Private Label Solutions",
                  subtitle: "From rapid prototype sampling to scheduled container dispatches with full ISO 9001:2015 quality compliance.",
                  image: "/assets/hero-banner-oem.png",
                  badge: "Slide 02 • Active"
                },
                {
                  id: 3,
                  title: "Delivering Reliable Equestrian Gear Across The Globe",
                  subtitle: "Serving USA, UK, Germany & Australia with specialized manufacturing equipment and global logistics.",
                  image: "/assets/manufacturing unit  (2).jpg",
                  badge: "Slide 03 • Active"
                }
              ].map((slide) => (
                <div 
                  key={slide.id}
                  style={{ 
                    backgroundColor: '#ffffff', 
                    borderRadius: '20px', 
                    overflow: 'hidden', 
                    border: '1px solid rgba(0,0,0,0.08)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* Banner Preview Image with Locked Overlay */}
                  <div style={{ height: '180px', position: 'relative', backgroundColor: '#111', overflow: 'hidden' }}>
                    <img 
                      src={slide.image} 
                      alt={slide.title}
                      onError={(e) => { e.target.src = '/assets/hero-banner-main.png'; }}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.88 }} 
                    />
                    <div style={{ position: 'absolute', top: '12px', left: '12px', padding: '4px 10px', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, backdropFilter: 'blur(4px)' }}>
                      {slide.badge}
                    </div>
                    <div style={{ position: 'absolute', top: '12px', right: '12px', padding: '4px 10px', borderRadius: '8px', backgroundColor: '#fee2e2', color: '#b91c1c', fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Lock size={11} /> Locked
                    </div>
                  </div>

                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h4 style={{ margin: '0 0 8px 0', fontSize: '1.05rem', fontWeight: 700, color: '#111827' }}>
                      {slide.title}
                    </h4>
                    <p style={{ margin: '0 0 16px 0', fontSize: '0.84rem', color: '#6b7280', lineHeight: 1.4, flex: 1 }}>
                      {slide.subtitle}
                    </p>

                    <div style={{ display: 'flex', gap: '10px', paddingTop: '14px', borderTop: '1px solid #f3f4f6' }}>
                      <button
                        disabled
                        style={{ flex: 1, padding: '9px 14px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', color: '#9ca3af', fontSize: '0.82rem', fontWeight: 600, cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                      >
                        <Lock size={13} /> Update Image
                      </button>
                      <button
                        disabled
                        style={{ flex: 1, padding: '9px 14px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', color: '#9ca3af', fontSize: '0.82rem', fontWeight: 600, cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                      >
                        <Lock size={13} /> Edit Text
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* --- ADD / EDIT MODAL --- */}
      {isModalOpen && editingProduct && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', backdropFilter: 'blur(4px)' }}>
          <div style={{ width: '100%', maxWidth: '680px', maxHeight: '92vh', backgroundColor: '#ffffff', borderRadius: '24px', padding: '32px', overflowY: 'auto', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', position: 'relative' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                {editingProduct.id ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Quilted 600D Ripstop Horse Boots"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                    Item Code (SKU)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. VOBT#6000"
                    value={editingProduct.code}
                    onChange={(e) => setEditingProduct({ ...editingProduct, code: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                    Category *
                  </label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4', fontWeight: 500 }}
                  >
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                    Badge Tag (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 600D Ripstop / 18mm Foam"
                    value={editingProduct.badge}
                    onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4' }}
                  />
                </div>
              </div>

              {/* Image Upload or URL */}
              <div>
                <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                  Product Image
                </label>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <input
                    type="text"
                    placeholder="/assets/image.png or URL"
                    value={editingProduct.image}
                    onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                    style={{ flex: 1, padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4' }}
                  />
                  <label style={{ padding: '10px 16px', borderRadius: '10px', backgroundColor: '#111', color: '#fff', fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Upload size={15} />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handleImageFileChange} style={{ display: 'none' }} />
                  </label>
                </div>
                {editingProduct.image && (
                  <div style={{ marginTop: '10px', height: '100px', width: '140px', borderRadius: '10px', border: '1px solid #ddd', overflow: 'hidden', backgroundColor: '#f4f3ef', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={editingProduct.image} alt="Preview" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter detailed description of craftsmanship, materials, and usage..."
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4', fontSize: '0.90rem', resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                  Key Highlights / Features (One per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Quilted Outer Layer (600D Ripstop)&#10;Soft Tafta Inner Lining&#10;Thick 18 mm Foam Protection"
                  value={editingProduct.features}
                  onChange={(e) => setEditingProduct({ ...editingProduct, features: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4', fontSize: '0.90rem', resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.80rem', fontWeight: 600, color: '#444', marginBottom: '4px' }}>
                  Technical Specifications (Key: Value format, one per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="material: 600D Waterproof Ripstop&#10;protection: 18mm Shock Absorbing Foam&#10;fastening: Wide Multi-Point Velcro Closures"
                  value={editingProduct.specs}
                  onChange={(e) => setEditingProduct({ ...editingProduct, specs: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.12)', backgroundColor: '#f8f7f4', fontSize: '0.90rem', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{ padding: '12px 20px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: '#ffffff', cursor: 'pointer', fontWeight: 600 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '12px 28px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Save size={16} />
                  <span>Save & Publish Product</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 10000, backgroundColor: '#111', color: '#fff', padding: '12px 22px', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.92rem' }}>
          <Check size={18} color="var(--accent-gold)" />
          <span>{toast}</span>
        </div>
      )}

      </div>
    </div>
  );
}

