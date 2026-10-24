import { useEffect, useState } from "react";
import Button from "../../components/Button.jsx";
import {
  fetchProducts,
  createProduct,
  updateProduct,
} from "../../services/ProductService.js";
import { fetchCategories } from "../../services/CategoryService.js";

const emptyForm = {
  product_name: "",
  product_description: "",
  price: "",
  stock: "",
  category_id: "",
  availability_status: "Available",
  image: null,
};

const AdminProductPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [imagePreview, setImagePreview] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetchProducts();

      setProducts(response.data.data || []);
    } catch (err) {
      console.error("Failed to load products:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await fetchCategories();

      setCategories(response.data || []);
    } catch (err) {
      console.error("Failed to load categories:", err);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    })); 

    setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    const allowedTypes = [
      "image/jpeg", 
      "image/png", 
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG, and WebP image formats are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setForm((prev) => ({
      ...prev,
      image: file,
    }));

    setImagePreview(URL.createObjectURL(file));
    setError("");
  }

  const validateForm = () => {
    const errors = {};

    const productName = form.product_name.trim();
    const productDescription = form.product_description.trim();

    // Product Name
    if (!productName) {
      errors.product_name = "Product name is required.";
    } else if (productName.length < 2) {
      errors.product_name =
        "Product name must be at least 2 characters long.";
    }

    // Product Description
    if (!productDescription) {
      errors.product_description =
        "Product description is required.";
    }

    // Price
    if (form.price === "") {
      errors.price = "Price is required.";
    } else if (Number.isNaN(Number(form.price))) {
      errors.price = "Price must be a valid number.";
    } else if (Number(form.price) < 0) {
      errors.price = "Price cannot be negative.";
    }

    // Stock
    if (form.stock === "") {
      errors.stock = "Stock is required.";
    } else if (!Number.isInteger(Number(form.stock))) {
      errors.stock = "Stock must be a whole number.";
    } else if (Number(form.stock) < 0) {
      errors.stock = "Stock cannot be negative.";
    }

    // Category
    if (!form.category_id) {
      errors.category_id = "Category is required.";
    }

    // Availability
    if (!form.availability_status) {
      errors.availability_status =
        "Availability status is required.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleAddProduct = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImagePreview("");
    setMessage("");
    setError("");
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingId(product._id);

    setForm({
      product_name: product.product_name || "",
      product_description: product.product_description || "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      category_id: product.category_id?._id || "",
      availability_status: product.availability_status || "Available",
      image: null,
    });
    setImagePreview(product.image_url || "");

    setMessage("");
    setError("");
    setShowModal(true);
  };

  const handleCancel = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
    setImagePreview("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");
      setFieldErrors({});

      const formData = new FormData();

      formData.append(
        "product_name",
        form.product_name.trim()
      );

      formData.append(
        "product_description",
        form.product_description.trim()
      );

      formData.append(
        "price",
        Number(form.price)
      );

      formData.append(
        "stock",
        Number(form.stock)
      );

      formData.append(
        "category_id",
        form.category_id
      );

      formData.append(
        "availability_status",
        form.availability_status
      );

      if (form.image) {
        formData.append("image", form.image);
      }

      if (editingId) {
        await updateProduct(editingId, formData);
        setMessage("Product updated successfully.");
      } else {
        await createProduct(formData);
        setMessage("Product created successfully.");
      }

      await loadProducts();

      setShowModal(false);
      setEditingId(null);
      setForm(emptyForm);
      setImagePreview("");
      setFieldErrors({});
    } catch (err) {
      console.error("Failed to save product:", err);
      console.error("Status:", err.response?.status);
      console.error("Validation response:", err.response?.data);
      console.error("Message:", err.message);

      setError(
        err.response?.data?.message ||
          "Failed to save product."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="mt-2 text-4xl font-black text-zinc-900">
              Product Management
            </h1>
          </div>

          <Button
            type="button"
            variant="primary"
            onClick={handleAddProduct}
            className="rounded-2xl bg-[#001F3F] px-6 py-4 text-sm font-bold uppercase tracking-widest text-white hover:bg-[#00335F]"
          >
            Add Product
          </Button>
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-6 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
            {message}
          </div>
        )}

        {error && !showModal && (
          <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}

        {/* Product Modal */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
            onClick={handleCancel}
          >
            <div
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-5 sm:px-8">
                <div>
                  <h2 className="text-2xl font-black text-zinc-900">
                    {editingId ? "Edit Product" : "Create Product"}
                  </h2>

                  <p className="mt-1 text-sm text-zinc-500">
                    {editingId
                      ? "Update the product information below."
                      : "Enter the details for the new product."}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
                  aria-label="Close"
                >
                  X
                </button>
              </div>

              {/* Error */}
              {error && (
                <div className="mx-6 mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 sm:mx-8">
                  {error}
                </div>
              )}

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8"
              >

                {/* Product Name */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Product Name
                  </label>

                  <input
                    type="text"
                    name="product_name"
                    value={form.product_name}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-[#FF9D00] focus:bg-white"
                  />

                  {fieldErrors.product_name && (
                    <p className="mt-1 text-xs font-semibold text-red-500">
                      {fieldErrors.product_name}
                    </p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Category
                  </label>

                  <select
                    name="category_id"
                    value={form.category_id}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-[#FF9D00] focus:bg-white"
                  >
                    <option value="">
                      Select Category
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category._id}
                        value={category._id}
                      >
                        {category.category_name}
                      </option>
                    ))}

                    {fieldErrors.category_id && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {fieldErrors.category_id}
                      </p>
                    )}
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-[#FF9D00] focus:bg-white"
                  />

                  {fieldErrors.price && (
                    <p className="mt-1 text-xs font-semibold text-red-500">
                      {fieldErrors.price}
                    </p>
                  )}
                </div>

                {/* Stock */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Stock
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    min="0"
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-[#FF9D00] focus:bg-white"
                  />

                  {fieldErrors.stock && (
                    <p className="mt-1 text-xs font-semibold text-red-500">
                      {fieldErrors.stock}
                    </p>
                  )}
                </div>

                {/* Product Image */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Product Image
                  </label>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none file:mr-4 file:rounded-lg file:border-0 file:bg-[#001F3F] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#00335F]"
                  />

                  <p className="mt-1 text-xs text-zinc-400">
                    JPG, PNG, or WebP. Maximum file size: 5 MB.
                  </p>

                  {imagePreview && (
                    <div className="mt-4">
                      <img
                        src={imagePreview}
                        alt="Product preview"
                        className="h-40 w-40 rounded-xl object-cover border border-zinc-200"
                      />
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Description
                  </label>

                  <textarea
                    name="product_description"
                    value={form.product_description}
                    onChange={handleChange}
                    rows="5"
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-[#FF9D00] focus:bg-white"
                  />

                  {fieldErrors.product_description && (
                    <p className="mt-1 text-xs font-semibold text-red-500">
                      {fieldErrors.product_description}
                    </p>
                  )}
                </div>

                {/* Availability */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Availability
                  </label>

                  <select
                    name="availability_status"
                    value={form.availability_status}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-[#FF9D00] focus:bg-white"
                  >
                    <option value="Available">
                      Available
                    </option>

                    <option value="Unavailable">
                      Unavailable
                    </option>
                  </select>

                  {fieldErrors.availability_status && (
                    <p className="mt-1 text-xs font-semibold text-red-500">
                      {fieldErrors.availability_status}
                    </p>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex items-end gap-3">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={saving}
                    className="flex-1 rounded-xl bg-[#001F3F] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#00335F] disabled:opacity-60"
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                      ? "Update Product"
                      : "Create Product"}
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleCancel}
                    disabled={saving}
                    className="flex-1 rounded-xl border-2 border-zinc-200 px-5 py-3 text-sm font-bold uppercase tracking-wider text-zinc-700 hover:bg-zinc-50"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Products */}
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="border-b border-zinc-100 px-6 py-5">
            <h2 className="text-lg font-black text-zinc-900">
              Products
            </h2>

            <p className="text-sm text-zinc-500">
              {products.length} product
              {products.length !== 1 ? "s" : ""}
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-zinc-500">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="p-10 text-center text-zinc-500">
              No products found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Product
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Price
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Stock
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-100">
                  {products.map((product) => (
                    <tr
                      key={product._id}
                      className="hover:bg-zinc-50"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-xs text-zinc-400">
                            {product.image_url ? (
                              <img
                                src={product.image_url}
                                alt={product.product_name}
                                className="h-12 w-12 rounded-xl object-cover"
                              />
                            ) : (
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-xs text-zinc-400">
                                No Img
                              </div>
                            )}
                          </div>
                          

                          <div>
                            <p className="font-bold text-zinc-900">
                              {product.product_name}
                            </p>

                            <p className="max-w-xs truncate text-xs text-zinc-400">
                              {product.product_description}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-zinc-600">
                        {product.category_id?.category_name ||
                          "N/A"}
                      </td>

                      <td className="px-6 py-5 text-sm font-bold text-zinc-900">
                        ₱{Number(product.price).toLocaleString()}
                      </td>

                      <td className="px-6 py-5 text-sm text-zinc-600">
                        {product.stock}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            product.availability_status ===
                            "Available"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {product.availability_status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-right">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() =>
                            handleEditProduct(product)
                          }
                          className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#001F3F] hover:bg-zinc-100"
                        >
                          Edit
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProductPage;