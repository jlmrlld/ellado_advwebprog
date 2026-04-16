import Button from '../../components/Button.jsx';
import ProductList from '../../components/ProductList.jsx';
import products from '../../assets/product-content.js';

const ProductListPage = () => {
  return (
    <div className="flex w-full flex-col font-sans antialiased bg-white">
      <section className="relative overflow-hidden bg-[#FF9D00] px-6 py-16 sm:px-10 sm:py-24 lg:px-12">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
        
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-4 inline-block rounded-full bg-black/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-900">
            Official Merchandise
          </p>
          <h1 className="max-w-2xl text-4xl font-black leading-tight text-zinc-900 sm:text-6xl">
            Campus essentials <br /> in a <span className="text-white">simple grid.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-800 font-medium">
            Browse practical items for class, study, commute, and everyday campus routines.
          </p>
          <div className="mt-10">
            <Button 
              to="/" 
              className="bg-white px-8 py-3 text-white rounded-full shadow-lg"
            >
              Back Home
            </Button>
          </div>
        </div>
      </section>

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

          <div className="min-h-[400px]">
            <ProductList products={products} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductListPage;