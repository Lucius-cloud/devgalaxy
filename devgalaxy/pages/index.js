export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white">
        <h1 className="text-xl font-bold">DevGalaxy</h1>
        <div className="space-x-6">
          <a href="#" className="hover:text-blue-400">Home</a>
          <a href="#" className="hover:text-blue-400">Projects</a>
          <a href="#" className="hover:text-blue-400">Blogs</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center mt-16">
        <h1 className="text-4xl font-extrabold">
          Welcome to <span className="text-blue-600">DevGalaxy 🚀</span>
        </h1>
        <p className="mt-4 text-gray-600">
          A universe of ideas, projects, and blogs built by developers for developers.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">
            🌌 Explore Projects
          </button>
          <button className="px-6 py-2 rounded-xl bg-gray-900 text-white hover:bg-gray-800">
            ✍️ Read Blogs
          </button>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mt-16 px-6">
        <h2 className="text-2xl font-bold text-center mb-6">✨ Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">🚀 Project 1</h3>
            <p className="text-gray-600">A short description about project 1.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">💡 Project 2</h3>
            <p className="text-gray-600">A short description about project 2.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">⚡ Project 3</h3>
            <p className="text-gray-600">A short description about project 3.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
