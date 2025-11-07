import React from 'react';
import { useState } from "react";


export default function BlogCard({ image, title, description, content }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4">
      <img src={image} alt={title} className="rounded-md w-408 h-auto object-cover" />
      <h2 className="text-xl font-semibold mt-4 text-gray-900">{title}</h2>
      <p className="text-gray-600 mt-2">{description}</p>

      <button
        className="mt-3 text-blue-600 font-semibold hover:underline"
        onClick={() => setShowModal(true)}
      >
        Read More →
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-lg w-full relative">
            <button
              className="absolute top-2 right-3 text-gray-600 hover:text-red-500"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-3">{title}</h2>
            <p className="text-gray-700 leading-relaxed">{content}</p>
          </div>
        </div>
      )}
    </div>
  );
}
