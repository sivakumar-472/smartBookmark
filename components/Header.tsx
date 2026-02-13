'use client'

import AuthButton from './AuthButton'

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">📚 Smart Bookmarks</h1>
        <AuthButton />
      </div>
    </header>
  )
}