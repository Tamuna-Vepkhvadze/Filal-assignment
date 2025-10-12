interface Props {
  query: string
  setQuery: (value: string) => void
}

const SearchInput = ({ query, setQuery }: Props) => (
  <form className="relative mb-6">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
    <input
      value={query}
      type="text"
      placeholder="Search for photos..."
      onChange={(e) => setQuery(e.target.value)}
      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border-2 border-gray-200 bg-white shadow-sm 
                focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 
                transition-all duration-300 text-gray-900 placeholder-gray-400"
    />
    {query && (
      <button
        type="button"
        onClick={() => setQuery("")}
        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    )}
  </form>
)
export default SearchInput
