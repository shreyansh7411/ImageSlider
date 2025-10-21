import React, { useState, useEffect } from 'react';
import Header from './Header';
import Categories from './Categories';
import SearchBox from './SearchBox';
import Slider from './Slider';
import Controls from './Controls';
import './ImageSlider.css';

const PEXELS_API_KEY = process.env.REACT_APP_PEXELS_API_KEY;

const ImageSlider = () => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch random images on component mount
  useEffect(() => {
    fetchRandomImages();
  }, []);

  const fetchRandomImages = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://api.pexels.com/v1/curated?per_page=30', {
        headers: {
          Authorization: PEXELS_API_KEY
        }
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();
      setImages(data.photos);
      setCurrentIndex(0);
    } catch (error) {
      console.error('Failed to fetch random images:', error);
      setError('Failed to load images. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchImages = async (query) => {
    if (!query.trim()) {
      setError('Please enter a search term.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=30`, {
        headers: {
          Authorization: PEXELS_API_KEY
        }
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.photos || data.photos.length === 0) {
        setError(`No images found for "${query}".`);
        setImages([]);
      } else {
        setImages(data.photos);
        setCurrentIndex(0);
        setError('');
      }
    } catch (error) {
      console.error('Failed to fetch images:', error);
      setError('Network error or API issue.');
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    if (images.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    if (images.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const downloadImage = () => {
    if (images.length === 0) {
      alert('No image found to download.');
      return;
    }

    const currentImage = images[currentIndex];
    const link = document.createElement('a');
    link.href = currentImage.src.large;
    link.download = `image-${currentIndex + 1}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert('Image downloaded!');
  };

  const copyImage = async () => {
    if (images.length === 0) {
      return false;
    }

    try {
      const currentImage = images[currentIndex];
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = currentImage.src.large;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error('Failed to load image.'));
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      return new Promise((resolve) => {
        canvas.toBlob(async (blob) => {
          if (blob) {
            if (navigator.clipboard && navigator.clipboard.write) {
              const item = new ClipboardItem({ [blob.type]: blob });
              await navigator.clipboard.write([item]);
              resolve(true);
            } else {
              downloadImage();
              resolve(false);
            }
          } else {
            resolve(false);
          }
        }, 'image/png');
      });

    } catch (error) {
      console.error('Error:', error);
      return false;
    }
  };

  return (
    <div className="image-slider">
      <Header />
      <Categories onCategoryClick={fetchImages} />
      <SearchBox onSearch={fetchImages} />
      <Slider
        images={images}
        currentIndex={currentIndex}
        onNext={nextSlide}
        onPrev={prevSlide}
        loading={loading}
        error={error}
      />
      <Controls
        onDownload={downloadImage}
        onCopy={copyImage}
        hasImages={images.length > 0}
      />
    </div>
  );
};

export default ImageSlider;