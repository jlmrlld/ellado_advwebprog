import Button from '../components/Button';
import Footer from '../components/Footer';

const NotFoundPage = () => {
  return (
    <div className="flex w-full flex-col font-sans antialiased text-zinc-900">
      <section className="bg-[#001F3F] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block text-[12px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
            Error 404
          </span>
          <h1 className="text-7xl font-black leading-tight text-white sm:text-8xl">
            Oops!
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-zinc-300">
            We can't seem to find the page you're looking for. It might have been moved or 
            deleted.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button to="/" className="min-w-[160px] shadow-lg transition-all hover:brightness-110">
              Back Home
            </Button>
            <Button to="/products" className="min-w-[160px] bg-white !text-[#001F3F] hover:bg-zinc-200">
              View Products
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 border-l-4 border-[#FF9D00] pl-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Quick Navigation
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900">Explore the site</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border-2 border-zinc-900 bg-[#FF9D00] p-8 transition-all hover:shadow-xl">
              <div>
                <h3 className="text-xl font-bold text-zinc-900">Home</h3>
                <p className="mt-2 text-zinc-600">Return to the main dashboard and latest featured content.</p>
              </div>
              <Button to="/" className="mt-8 w-fit text-white">Go Home</Button>
            </div>
            
            <div className="flex flex-col justify-between rounded-2xl border-2 border-zinc-900 bg-[#FF9D00] p-8 transition-all hover:shadow-xl">
              <div>
                <h3 className="text-xl font-bold text-zinc-900">Products</h3>
                <p className="mt-2 text-zinc-900/80">Browse our full collection of premium products and offers.</p>
              </div>
              <Button to="/products" className="mt-8 w-fit text-white">View Products</Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default NotFoundPage;