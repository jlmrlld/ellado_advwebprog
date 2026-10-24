import { useEffect, useState } from "react";
import Button from "../../components/Button.jsx";
import ProductList from "../../components/ProductList.jsx";
import { fetchProducts } from "../../services/ProductService.js";
import { fetchCategories } from "../../services/CategoryService.js";

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (search.trim()) {
        params.search = search.trim();
      }

      if (category) {
        params.category = category;
      }

      const response = await fetchProducts(params);

      console.log("Products response:", response.data);
      
      setProducts(response.data.data || []);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await fetchCategories();

      console.log("Categories response:", response.data);

      setCategories(response.data || []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [category]);

  const handleSearch = (e) => {
    e.preventDefault();
    loadProducts();
  }

  return (
    <div className="flex w-full flex-col bg-white font-sans antialiased">
      

      {/* Products */}
      <section className="px-6 py-12 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
              Featured Collection
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
              All Products
            </h2>

            <div className="mt-4 h-1.5 w-12 rounded-full bg-[#001F3F]" />
          </div>

          <div className="mb-10 flex flex-col gap-4 md:flex-row">
            <form
              onSubmit={handleSearch}
              className="flex flex-1 gap-3"
            >
              <input
                type="text"
                placeholder="Search products here"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-[#B0C4DE] focus:bg-white focus:ring-4 focus:ring-[#B0C4DE]/20"
              />
              <Button
                type="submit"
                className="rounded-xl bg-[#001F3F] px-6 py-3 text-white"
              >
                Search
              </Button>
            </form>

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 outline-none focus:border-[#B0C4DE] focus:bg-white focus:ring-4 focus:ring-[#B0C4DE]/20"
            >
              <option value="">All Categories</option>

              {categories.map((cat) => (
                <option
                  key={cat._id}
                  value={cat.category_name}
                >
                  {cat.category_name}
                </option>
              ))}
            </select>
          </div>

          <div className="min-h-[400px]">
            {loading && (
              <p className="text-center text-zinc-500">
                Loading products...
              </p>
            )}

            {error && (
              <p className="text-center text-red-500">
                {error}
              </p>
            )}

            {!loading && !error && products.length === 0 && (
              <p className="text-center text-zinc-500">
                No products found.
              </p>
            )}

            {!loading && !error && products.length > 0 && (
              <ProductList products={products} />
            )}

          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductListPage;