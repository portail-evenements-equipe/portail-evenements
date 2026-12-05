function SearchBar({
  query,
  onQueryChange,
  category,
  categories,
  onCategoryChange,
}) {
  return (
    <form className="search-panel" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="field-group">
        <label htmlFor="event-search">Rechercher un événement</label>
        <input
          autoComplete="off"
          id="event-search"
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Un titre ou un lieu"
          type="search"
          value={query}
        />
      </div>
      <div className="field-group">
        <label htmlFor="event-category">Catégorie</label>
        <select
          id="event-category"
          onChange={(event) => onCategoryChange(event.target.value)}
          value={category}
        >
          <option value="">Toutes les catégories</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </form>
  );
}

export default SearchBar;
