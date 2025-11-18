
import React from 'react';

const images = [
  "https://picsum.photos/400/400?random=1",
  "https://picsum.photos/400/400?random=2",
  "https://picsum.photos/400/400?random=3",
  "https://picsum.photos/400/400?random=4",
  "https://picsum.photos/400/400?random=5",
  "https://picsum.photos/400/400?random=6",
];

const PhotoGallery: React.FC = () => {
  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold text-center text-rose-600 mb-6">گوشه‌ای از خاطرات شیرین ما</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {images.map((src, index) => (
          <div key={index} className="overflow-hidden rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <img src={src} alt={`خاطره ${index + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PhotoGallery;
