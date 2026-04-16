import { useParams } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import products from '../../assets/product-content.js';

function ProductPage() {
  const { name } = useParams();
  const product = products.find(product => product.name === name);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-black text-zinc-900">Product not found</h1>
          <p className="mt-4 text-zinc-500 mb-8">It seems this item has left the campus.</p>
          <Button to="/products" className="bg-[#001F3F] text-white px-8 py-3 rounded-full">
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col bg-white font-sans antialiased">
      
      {/* 1. Header Section: Clean & Focused */}
      <section className="bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <Button to="/products" className="bg-white px-8 py-3 text-white rounded-full shadow-lg">
              ← Back to Shop
            </Button>
          </div>
          
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
            {product.category}
          </p>
          <h1 className="text-4xl font-black leading-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            {product.title}
          </h1>
          
          <div className="mt-4 flex items-center gap-4">
            <span className="text-2xl font-black text-zinc-900">{product.price}</span>
            <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
              {product.stock}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Content Section: Depth without Borders */}
      <section className="px-4 py-12 sm:px-6 lg:px-8 bg-zinc-50/50">
        <div className="mx-auto max-w-5xl grid gap-12 lg:grid-cols-2 lg:items-start">
          
          {/* Image Side: Soft Shadow instead of border */}
          <div className="overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-zinc-200">
            <img 
              src={product.image} 
              alt={product.title} 
              className="aspect-square h-full w-full object-cover" 
            />
          </div>

          {/* Details Side */}
          <div className="flex flex-col justify-center">
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6">Product Description</h2>
            <div className="space-y-6">
              {product.content.map((paragraph, index) => (
                <p key={index} className="text-lg leading-relaxed text-zinc-600 font-medium">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Action Area */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <Button 
                variant="primary" 
                className="flex-1 !bg-zinc-900 text-white py-4 rounded-2xl font-bold shadow-xl hover:bg-zinc-800 transition-all"
              >
                Add to Cart
              </Button>
              <Button 
                to="/products" 
                className="flex-1 !bg-white border-2 border-zinc-100 py-4 rounded-2xl font-bold text-zinc-900 hover:bg-zinc-50 transition-all text-center"
              >
                Keep Shopping
              </Button>
            </div>
            
            <p className="mt-6 text-center lg:text-left text-xs text-zinc-400 font-medium italic">
              * Official National University Bulldogs Merchandise
            </p>
          </div>
        </div>
      </section>

      {/* 3. Bottom Spacer / Navigation */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-5xl border-t border-zinc-100 pt-12 flex justify-center">
           <p className="text-zinc-300 font-bold uppercase tracking-[0.5em] text-[10px]">BulldogEx Quality Guaranteed</p>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;