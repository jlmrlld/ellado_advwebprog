import { Link } from 'react-router-dom'; // Or your custom Button component

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-[#FF9D00] bg-[#001F3F] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          
          <div className="max-w-xs">
            <p className="text-2xl font-black tracking-tight text-white">
              BulldogEx Shop
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Explore campus uniforms, student essentials, and school merch in one
              quick storefront.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-16">
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF9D00]">
                Shop
              </p>
              <ul className="space-y-3 text-sm font-medium text-zinc-300">
                <li><Link to="/products" className="transition-colors hover:text-white">All Products</Link></li>
                <li><Link to="/cart" className="transition-colors hover:text-white">Your Cart</Link></li>
                <li><Link to="/pickup" className="transition-colors hover:text-white">Pickup Info</Link></li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF9D00]">
                Account
              </p>
              <ul className="space-y-3 text-sm font-medium text-zinc-300">
                <li><Link to="/auth/signin" className="transition-colors hover:text-white">Sign In</Link></li>
                <li><Link to="/auth/signup" className="transition-colors hover:text-white">Sign Up</Link></li>
                <li><Link to="/support" className="transition-colors hover:text-white">Help Center</Link></li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;