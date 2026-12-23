import { Suspense } from 'react'
import { SearchPageContent } from './SearchPageContent'

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="pt-20 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-pulse">🔍</div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    }>
      <SearchPageContent />
    </Suspense>
  )
}
