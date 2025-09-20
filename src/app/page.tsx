import React from 'react'

const page = () => {
  return (
    <div>
      <main className="min-h-screen bg-yellow-50">
      <nav className="flex justify-between items-center bg-yellow-600 text-white px-6 py-4">
        <h1 className="text-xl font-semibold">Foodies</h1>
        <div className="space-x-4">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Menu</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </nav>
      <section className="flex flex-col items-center p-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Delicious Foods</h2>
        <p className="text-gray-600 mb-6">Taste recipes from around the world.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <img src="/shari.jpg" alt="Pizza" className="rounded-lg shadow" />
          <img src="/shari.jpg" alt="Burger" className="rounded-lg shadow" />
          <img src="/shari.jpg" alt="Dessert" className="rounded-lg shadow" />
        </div>
      </section>
    </main>
    </div>
  )
}

export default page
