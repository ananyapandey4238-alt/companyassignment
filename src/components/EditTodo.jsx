export default function EditTodo() {
  return (
    <div className="w-80 bg-gray-900 border border-gray-800 rounded-lg p-4">
      <h3 className="mb-4">← Edit Todo</h3>

      <input
        type="text"
        value="Carrot"
        className="w-full bg-black border border-gray-700 rounded px-3 py-2 mb-3"
      />

      <textarea
        className="w-full bg-black border border-gray-700 rounded px-3 py-2 h-24 mb-4"
        defaultValue="Carrot improves eyesight."
      />

      <button className="w-full bg-blue-600 py-2 rounded">
        Save
      </button>
    </div>
  );
}