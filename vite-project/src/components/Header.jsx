import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, User, LogOut, LogIn } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = ({ onSearch, searchTerm }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchTerm || '');
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchInput);
    }
    navigate('/');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <h1>ShopEase</h1>
          </Link>

          {/* Search Bar */}
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-container">
              <input
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                <Search size={32} />
              </button>
            </div>
          </form>

          {/* Navigation */}
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              All Products
            </Link>
            <Link to="/electronics" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Electronics
            </Link>
            <Link to="/clothing" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Clothing
            </Link>
            <Link to="/furniture" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Furniture
            </Link>
            <Link to="/sports" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Sports
            </Link>
            <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
          </nav>

          {/* User Actions */}
          <div className="user-actions">
            {isAuthenticated ? (
              <>
                <div className="user-info">
                  <Link to="/profile" className="user-profile">
                    <User size={20} />
                    <span className="user-name">
                      {user?.firstName || 'Profile'}
                    </span>
                  </Link>
                  <button onClick={handleLogout} className="logout-button">
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="login-button">
                  <LogIn size={20} />
                  <span>Login</span>
                </Link>
                <Link to="/signup" className="signup-button">
                  Sign Up
                </Link>
              </div>
            )}

            <Link to="/cart" className="cart-button">
              <ShoppingCart size={24} />
              {getCartItemsCount() > 0 && (
                <span className="cart-badge">{getCartItemsCount()}</span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button className="menu-toggle" onClick={toggleMenu}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
