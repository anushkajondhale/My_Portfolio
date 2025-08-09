import { useEffect } from 'react';

export const usePreloadResources = () => {
  useEffect(() => {
    // Preload critical images
    const criticalImages = [
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1181678/pexels-photo-1181678.jpeg?auto=compress&cs=tinysrgb&w=800',
    ];

    const preloadImages = criticalImages.map(src => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = reject;
        img.src = src;
      });
    });

    Promise.allSettled(preloadImages).then(() => {
      console.log('Critical images preloaded');
    });

    // Preload fonts
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        console.log('Fonts loaded');
      });
    }
  }, []);
};
