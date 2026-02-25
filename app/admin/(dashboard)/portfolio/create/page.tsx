"use client";

export default function CreatePortfolioPage() {
  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-dark-color">Add Portfolio Item</h2>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Project Title"
          className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary-color"
        />
        <input
          type="text"
          placeholder="Project URL"
          className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary-color"
        />
        <input
          type="file"
          className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-color"
        />

        <button
          type="submit"
          className="bg-primary-color hover:bg-primary-color/80 text-white px-4 py-2 rounded mt-4 w-32"
        >
          Add
        </button>
      </form>
    </div>
  );
}
