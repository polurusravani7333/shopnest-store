import { useEffect, useState } from "react";
import { getCategories, getProducts } from "../api/fakeStore.js";
import Filters from "../components/Filters.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0); // changing this re-runs the fetch

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    let ignore = false; // stops state updates if the page is left mid-request
    setLoading(true);
    setError(null);

    Promise.all([getProducts(), getCategories()])
      .then(([productData, categoryData]) => {
        if (!ignore) {
          setProducts(productData || []);
          setCategories(categoryData || []);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Work out which products to show: search → category → sort.
  const query = search.trim().toLowerCase();
  let visibleProducts = products
    .filter((p) => p.title.toLowerCase().includes(query))
    .filter((p) => category === "all" || p.category === category);

  if (sort === "price-asc") {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setSort("default");
  }

  return (
    <>
      <section className="hero">
        <h1>Everyday things, fairly priced.</h1>
        <p>Clothing, jewellery and electronics in one place. Add what you like to your cart, it stays saved even if you close the tab.</p>
      </section>

      {loading && <Loader message="Loading products…" />}

      {!loading && error && <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />}

      {!loading && !error && (
        <>
          <Filters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            categories={categories}
            sort={sort}
            onSortChange={setSort}
          />

          <p className="result-count">
            Showing {visibleProducts.length} of {products.length} products
          </p>

          {visibleProducts.length === 0 ? (
            <div className="state-box">
              <h2>No products match “{search}”</h2>
              <p>Try a different name or another category.</p>
              <button className="btn btn-primary" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}

export default Home;
