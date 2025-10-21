import React, { useState } from 'react';

const Categories = ({ onCategoryClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const categories = ['sports', 'nature', 'anime', 'buildings', 'food'];

  const handleCategoryClick = (category) => {
    onCategoryClick(category);
    setIsMenuOpen(false); // Close menu after selection
  };

  return (
    <section className="categories">
      {/* Desktop layout */}
      <span className="label desktop-only">Get Images</span>
      <div className="category-bar desktop-only">
        {categories.map((category) => (
          <button 
            key={category}
            onClick={() => onCategoryClick(category)}
            className="category-btn"
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Mobile menu */}
      <div className="mobile-menu">
        <div className="mobile-header">
          <span className="label">Get Images</span>
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="menu-dropdown">
            {categories.map((category) => (
              <button 
                key={category}
                onClick={() => handleCategoryClick(category)}
                className="menu-item"
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;