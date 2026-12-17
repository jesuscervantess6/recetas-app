import { useEffect, useState } from 'react';
import axios from 'axios';

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/recipes');
        setRecipes(response.data.recipes);
      } catch (err) {
        setError('Error al cargar las recetas. Intenta de nuevo.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl font-semibold text-gray-600">Cargando recetas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-red-600 font-semibold">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Gestión de Recetas
        </h1>

        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full divide-y divide-gray-200 text-sm text-left">
            <thead className="bg-blue-600 text-white uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Imagen</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Cocina</th>
                <th className="px-4 py-3">Dificultad</th>
                <th className="px-4 py-3">Prep (min)</th>
                <th className="px-4 py-3">Cocción (min)</th>
                <th className="px-4 py-3">Calorías/Porción</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Detalles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recipes.map((recipe) => (
                <tr key={recipe.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-800">
                    {recipe.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{recipe.cuisine}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        recipe.difficulty === 'Easy'
                          ? 'bg-green-100 text-green-700'
                          : recipe.difficulty === 'Medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {recipe.difficulty}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{recipe.prepTimeMinutes} min</td>
                  <td className="px-4 py-3 text-gray-600">{recipe.cookTimeMinutes} min</td>
                  <td className="px-4 py-3 text-gray-600">{recipe.caloriesPerServing} kcal</td>
                  <td className="px-4 py-3 text-gray-800 font-medium">
                    ⭐ {recipe.rating}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelectedRecipe(recipe)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs font-medium cursor-pointer"
                    >
                      Ver receta
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedRecipe && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedRecipe.name}
              </h2>
              <button
                onClick={() => setSelectedRecipe(null)}
                className="text-gray-500 hover:text-gray-800 text-xl font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.name}
              className="w-full h-56 object-cover rounded-md mb-4"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm bg-gray-100 p-3 rounded-md mb-4">
              <p><strong>Cocina:</strong> {selectedRecipe.cuisine}</p>
              <p><strong>Dificultad:</strong> {selectedRecipe.difficulty}</p>
              <p><strong>Prep:</strong> {selectedRecipe.prepTimeMinutes} min</p>
              <p><strong>Cocción:</strong> {selectedRecipe.cookTimeMinutes} min</p>
              <p><strong>Calorías:</strong> {selectedRecipe.caloriesPerServing}</p>
              <p><strong>Rating:</strong> ⭐ {selectedRecipe.rating}</p>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Ingredientes</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm">
                {selectedRecipe.ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Instrucciones</h3>
              <ol className="list-decimal list-inside space-y-1 text-gray-700 text-sm">
                {selectedRecipe.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={() => setSelectedRecipe(null)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded text-sm cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
