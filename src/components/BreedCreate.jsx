import { useState } from "react";

export default function BreedCreate({ onCreate }) {
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [size, setSize] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate({ name, origin, size });
    setName("");
    setOrigin("");
    setSize("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-4">
      <h2 className="text-2xl font-semibold">Add a Breed</h2>
      <input
        type="text"
        placeholder="Breed Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 rounded bg-white/30 placeholder-gray-200"
        required
      />
      <input
        type="text"
        placeholder="Origin"
        value={origin}
        onChange={(e) => setOrigin(e.target.value)}
        className="w-full p-2 rounded bg-white/30 placeholder-gray-200"
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={size}
        onChange={(e) => setSize(e.target.value)}
        className="w-full p-2 rounded bg-white/30 placeholder-gray-200"
        required
      />
      <button className="w-full bg-white text-purple-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition">
        Add Breed
      </button>
    </form>
  );
}
