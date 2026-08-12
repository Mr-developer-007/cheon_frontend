import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { base_url } from './utlis';

const CollectionSection = async () => {
  let collections = [];
  
  try {
    const response = await fetch(`${base_url}/all/collections`, { 
      // Add next: { revalidate: 3600 } if you want it to cache and update periodically
      cache: 'no-store' 
    });
    
    if (response.ok) {
      const data = await response.json();
     
      collections = data.data
    }
  } catch (error) {
    console.error("Failed to fetch collections:", error);
  }

  
  // If no data, don't render the section
  if (!collections || collections.length === 0) return null;

  return (
    <section className="py-10  container font-[Cormorant] px-4 mx-auto bg-white">
      
      {/* Premium Header */}
      <div className="text-center mb-16 lg:mb-24">
        <h2 className="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-3">
          Discover
        </h2>
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
          Cheon Collections
        </h3>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {  collections.map((collection) => (
          <Link 
            key={collection._id} 
            href={`/collections/${collection._id}`} // Adjust link path as needed
            className="group relative block w-full overflow-hidden  aspect-[4/5] md:aspect-[3/4] cursor-pointer"
          >
            {/* Background Image */}
            <img
              src={collection.image}
              alt={collection.title}
              // fill
              className="object-cover "
              sizes="(max-width: 768px) 100vw, 50vw"
              // priority
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Text Content */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col justify-end translate-y-4 transition-transform duration-500 ease-out group-hover:translate-y-0">
              <h4 className="text-2xl md:text-3xl font-medium text-white mb-3 tracking-wide">
                {collection.title}
              </h4>
              
              <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-2 mb-6 opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100">
                {collection.des}
              </p>

              {/* Call to Action */}
              <div className="inline-flex items-center text-white font-medium text-sm uppercase tracking-widest transition-all duration-300 group-hover:text-blue-300">
                <span>Explore Collection</span>
                <FiArrowRight className="ml-2 transform transition-transform duration-300 group-hover:translate-x-2" size={18} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CollectionSection;