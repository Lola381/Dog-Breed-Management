import { useState } from "react";

export default function BreedEdit({ breed, onUpdate, onCancel }) {
  const [name, setName] = useState(breed.name);
  const [origin, setOrigin] = useState(breed.origin);
  const [size, setSize] = useState(breed.size);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ ...breed, name, origin, size });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-4">
      <h2 className="text-2xl font-semibold">✏️ Edit Breed</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 rounded bg-white/30"
      />
      <input
        type="text"
        value={origin}
        onChange={(e) => setOrigin(e.target.value)}
        className="w-full p-2 rounded bg-white/30"
      />
      <input
        type="text"
        value={size}
        onChange={(e) => setSize(e.target.value)}
        className="w-full p-2 rounded bg-white/30"
      />
      <div className="flex gap-2">
        <button className="flex-1 bg-white text-purple-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition">
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
