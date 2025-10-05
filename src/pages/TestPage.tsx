import React from 'react';

const TestPage: React.FC = () => {
  const testImages = [
    {
      id: 1,
      name: "Bonsai",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Lotus Grace",
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Blush Reverie",
      url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      name: "Red Luck",
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 5,
      name: "Flora Cottage",
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 6,
      name: "Eleanor",
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 7,
      name: "Quinn",
      url: "https://images.unsplash.com/photo-1519167758481-83f29c0a4b4e?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 8,
      name: "Madhur",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 9,
      name: "Ziva",
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 10,
      name: "Bentley",
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Image Test Page</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {testImages.map((image) => (
          <div key={image.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative">
              <img
                src={image.url}
                alt={image.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=${encodeURIComponent(image.name)}`;
                }}
                onLoad={() => console.log(`✅ ${image.name} loaded successfully`)}
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-800">{image.name}</h3>
              <p className="text-sm text-gray-600 mt-1">ID: {image.id}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestPage;