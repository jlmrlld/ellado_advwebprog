import Button from "./Button";

const ProductCard = ({ product, index }) => {
  return (
    <article className="rounded-3xl border-2 border-[#001F3F] bg-zinc-100 p-4">
      
      {/* Product Image */}
      <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-zinc-200">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.product_name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-sm text-zinc-400">
            No Image available
          </span>
        )}
      </div>

      {/* Category */}
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
        {product.category_id?.category_name || "Uncategorized"}{" "}
        {String(index + 1).padStart(2, "0")}
      </p>

      {/* Product Name */}
      <h3 className="mt-2 text-lg font-semibold text-zinc-900">
        {product.product_name}
      </h3>

      {/* Price */}
      <p className="mt-2 text-base font-bold text-zinc-900">
        ₱{product.price}
      </p>

      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-zinc-600">
        {product.product_description
          ? `${product.product_description.substring(0, 120)}${
              product.product_description.length > 120 ? "..." : ""
            }`
          : "No description available."}
      </p>

      {/* View Product */}
      <Button
        to={`/products/${product._id}`}
        className="mt-4"
      >
        View Product
      </Button>
    </article>
  );
};

export default ProductCard;