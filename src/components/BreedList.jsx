export default function BreedList({ breeds, onDelete, onEdit, onSelect }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Breed List</h2>
      {breeds.length === 0 ? (
        <p className="text-gray-200">No breeds added yet.</p>
      ) : (
        <ul className="space-y-4">
          {breeds.map((breed) => (
            <li
              key={breed.id}
              className="flex justify-between items-center p-4 rounded bg-white/20"
            >
              <div>
                <h3 className="text-lg font-bold">{breed.name}</h3>
                <p className="text-sm text-gray-200">
                  Origin: {breed.origin} | Size: {breed.size}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onSelect(breed)}
                  className="bg-emerald-300 px-3 py-1 rounded text-sm hover:bg-emerald-600"
                >
                  View
                </button>
                <button
                  onClick={() => onEdit(breed)}
                  className="bg-emerald-400 px-3 py-1 rounded text-sm hover:bg-emerald-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(breed.id)}
                  className="bg-emerald-500 px-3 py-1 rounded text-sm hover:bg-emerald-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
