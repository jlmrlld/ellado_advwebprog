import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import logo from '../assets/img/nubdexchange_logo.png';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
];

const navLinkClassName = ({ isActive }) =>
  [
    'rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-200',
    isActive
      ? 'bg-[#FF9D00] text-[#001F3F] shadow-md'
      : 'text-zinc-300 hover:text-white hover:bg-white/10',
  ].join(' ');

const NavBar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    setIsLoggedIn(!!token);

    if (userData) {
      try {
        const user = JSON.parse(userData);
        const loggedInUser = user.user || user;

        setIsAdmin(loggedInUser.role === "Admin");
      } catch (error) {
        console.error("Failed to read user:", error);
        setIsAdmin(false);
      }
    } else {
      setIsAdmin(false);
    }
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#001F3F]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="group flex items-center gap-3">
          <div className="relative">
            <img 
              src={logo} 
              alt="BulldogEx" 
              className="h-10 w-10 rounded-full border-2 border-[#FF9D00] bg-white object-contain p-0.5 transition-transform group-hover:scale-105" 
            />
            <div className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(255,157,0,0.3)] group-hover:shadow-[0_0_20px_rgba(255,157,0,0.5)] transition-all" />
          </div>
          <div className="flex flex-col">
            <p className="text-xl font-black tracking-tight text-white">
              BulldogEx
            </p>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400">Shop</span>
          </div>
        </NavLink>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-1 md:flex">
            {!isAdmin && 
              links.map((link) => (
                <NavLink 
                  key={link.to} 
                  to={link.to} 
                  end={link.to === '/'} 
                  className={navLinkClassName}
                >
                  {link.label}
                </NavLink>
              ))}

            {isLoggedIn && !isAdmin && ( 
              <>
                <NavLink
                  to="/cart"
                  className={navLinkClassName}
                >
                  Cart
                </NavLink>

                <NavLink
                  to="/orders"
                  className={navLinkClassName}
                >
                  Orders
                </NavLink>
              </>
            )}

            {isAdmin && (
               <>
                <NavLink
                  to="/admin/products"
                  className={navLinkClassName}
                >
                  Manage Products
                </NavLink>

                <NavLink
                  to="/admin/orders"
                  className={navLinkClassName}
                >
                  Manage Orders
                </NavLink>

                <NavLink
                  to="/admin/reviews"
                  className={navLinkClassName}
                >
                  Manage Reviews
                </NavLink>

                <NavLink
                  to="/admin/users"
                  className={navLinkClassName}
                >
                  Manage Users
                </NavLink>
              </>
            )}
          </nav>

          <div className="hidden h-6 w-px bg-white/20 md:block" />

          <div className="flex items-center gap-3">
            {!isLoggedIn && (
              <NavLink
                to="/auth/signin" 
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-300 hover:text-white px-2 transition-colors"
              >
                Sign In
              </NavLink>
            )}

            {isLoggedIn && (
              <NavLink
                to="/profile"
                className={navLinkClassName}
              >
                Profile
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;