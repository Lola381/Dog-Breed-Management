import { useState } from "react";
import BreedCreate from "./components/BreedCreate";
import BreedEdit from "./components/BreedEdit";
import BreedList from "./components/BreedList";
import BreedShow from "./components/BreedShow";

export default function BreedManager() {
  const [breeds, setBreeds] = useState([]);
  const [editingBreed, setEditingBreed] = useState(null);
  const [selectedBreed, setSelectedBreed] = useState(null);

  const addBreed = (breed) => {
    setBreeds([...breeds, { id: Date.now(), ...breed }]);
  };

  const updateBreed = (updatedBreed) => {
    setBreeds(breeds.map((b) => (b.id === updatedBreed.id ? updatedBreed : b)));
    setEditingBreed(null);
  };

  const deleteBreed = (id) => setBreeds(breeds.filter((b) => b.id !== id));

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-6 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/47/07/4f/47074fdd96031e73def7ea6c00bb6210.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Frosted glass container */}
      <div className="relative w-full max-w-4xl p-8 rounded-2xl shadow-lg backdrop-blur-lg bg-white/20 border border-white/30 text-white">
        <h1 className="text-4xl font-bold mb-6 text-center drop-shadow-lg">
            Manage Dog Breeds
        </h1>

        {editingBreed ? (
          <BreedEdit breed={editingBreed} onUpdate={updateBreed} onCancel={() => setEditingBreed(null)} />
        ) : selectedBreed ? (
          <BreedShow breed={selectedBreed} onClose={() => setSelectedBreed(null)} />
        ) : (
          <BreedCreate onCreate={addBreed} />
        )}

        <BreedList
          breeds={breeds}
          onDelete={deleteBreed}
          onEdit={setEditingBreed}
          onSelect={setSelectedBreed}
        />
      </div>
    </div>
  );
}
