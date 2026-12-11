import { formatCategory } from "../utils/format.js";

// A "controlled" form: the values come from the parent (Home) through props,
// and every change is sent back up with the onChange functions.
function Filters({ search, onSearchChange, category, onCategoryChange, categories, sort, onSortChange }) {
  return (
    <section className="filters" aria-label="Search and filter products">
      <div className="field field-search">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          placeholder="Search by product name"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="default">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>

      <div className="chips" role="group" aria-label="Category">
        {["all", ...categories].map((cat) => (
          <button
            key={cat}
            className={category === cat ? "chip active" : "chip"}
            aria-pressed={category === cat}
            onClick={() => onCategoryChange(cat)}
          >
            {cat === "all" ? "All products" : formatCategory(cat)}
          </button>
        ))}
      </div>
    </section>
  );
}

export default Filters;
