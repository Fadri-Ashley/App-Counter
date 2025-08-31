import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);

  const handleDecrement = () => setCount(count - 1);

  const handleReset = () => setCount(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">🚀 Counter App</h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
        <p className="text-2xl font-semibold mb-4">Count: {count}</p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleDecrement}
            className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
          >
            - Kurang
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600"
          >
            🔄 Reset
          </button>
          <button
            onClick={handleIncrement}
            className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600"
          >
            + Tambah
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
