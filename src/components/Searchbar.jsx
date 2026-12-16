function Searchbar({ search, setSearch }) {
    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Search for products..."
                value={search}
                onChange={event => setSearch(event.target.value)}
            />

            {search && (
                <button onClick={() => setSearch("")}>
                    Clear
                </button>
            )}
        </div>
    );
}

export default Searchbar;