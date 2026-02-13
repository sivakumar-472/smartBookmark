'use client'

import { useEffect, useState } from 'react'
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react'

type Bookmark = {
  id: number
  url: string
  title: string
  created_at: string
}

export default function BookmarkList() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = useSupabaseClient()
  const user = useUser()

  const fetchBookmarks = async () => {
    if (!user) {
      setBookmarks([])
      return
    }

    const { data, error } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) {
      setBookmarks(data || [])
    }
  }

  // First load and automatic refresh
  useEffect(() => {
    fetchBookmarks().then(() => setLoading(false))

    // ✅ Refresh bookmarks automatically once every 1 second
    const interval = setInterval(fetchBookmarks, 1000)

    return () => {
      clearInterval(interval)
      setBookmarks([])
      setLoading(true)
    }
  }, [user])

  const deleteBookmark = async (id: number) => {
    await supabase
      .from('bookmarks')
      .delete()
      .eq('id', id)

    // Refresh immediately after delete
    await fetchBookmarks()
  }

  if (!user) return null

  if (loading) {
    return <div className="text-center py-4">Loading bookmarks...</div>
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Bookmarks</h2>
      {bookmarks.length === 0 ? (
        <p className="text-gray-500">No bookmarks yet. Add one above!</p>
      ) : (
        <ul className="space-y-3">
          {bookmarks.map((bookmark) => (
            <li
              key={bookmark.id}
              className="flex items-center justify-between p-4 bg-white rounded-lg shadow"
            >
              <div className="flex-1">
                <a
                  href={bookmark.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline font-medium"
                >
                  {bookmark.title}
                </a>
                <p className="text-sm text-gray-500 truncate">{bookmark.url}</p>
              </div>
              <button
                onClick={() => deleteBookmark(bookmark.id)}
                className="ml-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}