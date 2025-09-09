export default function BreedShow({ breed, onClose }) {
  return (
    <div className="mb-6 p-6 rounded-lg bg-white/20 text-center">
      <h2 className="text-2xl font-bold mb-2">{breed.name}</h2>
      <p className="mb-1">Origin: {breed.origin}</p>
      <p className="mb-4">Size: {breed.size}</p>
      <button
        onClick={onClose}
        className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
      >
        Close
      </button>
    </div>
  );
}
