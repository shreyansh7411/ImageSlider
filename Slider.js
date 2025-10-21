import React from 'react';

const Slider = ({ images, currentIndex, onNext, onPrev, loading, error }) => {
  if (loading) {
    return (
      <div className="slider-container">
        <div className="slider loading">
          <p>Loading images...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="slider-container">
        <div className="slider error">
          <p>❌ {error}</p>
        </div>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="slider-container">
        <div className="slider empty">
          <p>No images to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className="slider-container">
      <div className="slider">
        <img 
          src={images[currentIndex].src.large} 
          alt={images[currentIndex].photographer || 'Image'} 
        />
      </div>
      <div className="nav prev" onClick={onPrev}>
        <i className="fa-solid fa-chevron-left"></i>
      </div>
      <div className="nav next" onClick={onNext}>
        <i className="fa-solid fa-chevron-right"></i>
      </div>
    </div>
  );
};

export default Slider;