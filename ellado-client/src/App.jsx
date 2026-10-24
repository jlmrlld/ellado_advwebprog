import { createBrowserRouter, RouterProvider } from 'react-router-dom'

//HomePage Structure
import Layout from './layouts/Layout';
import ProductPage from './pages/LandingPages/ProductPage';
import HomePage from './pages/LandingPages/HomePage';
import AboutPage from './pages/LandingPages/AboutPage';
import ProductListPage from './pages/LandingPages/ProductListPage';
import CartPage from './pages/LandingPages/CartPage';
import ProfilePage from "./pages/LandingPages/ProfilePage";
import OrdersPage from "./pages/LandingPages/OrdersPage";
import CheckoutPage from './pages/LandingPages/CheckoutPage';

//Admin Pages
import AdminProductPage from "./pages/DashboardPages/AdminProductPage";
import ManageUsersPage from "./pages/DashboardPages/ManageUsersPage";
import ManageOrdersPage from "./pages/DashboardPages/ManageOrdersPage";
import ManageReviewsPage from "./pages/DashboardPages/ManageReviewsPage";

//Auth Pages Structure
import AuthLayout from './layouts/AuthLayout';
import SignInPage from './pages/AuthPages/SignInPage';
import SignUpPage from './pages/AuthPages/SignUpPage';

import NotFoundPage from './pages/NotFoundPage';

const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: '',
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'products',
        element: <ProductListPage />,
      },
      {
        path: 'products/:id',
        element: <ProductPage />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
      {
        path: "orders",
        element: <OrdersPage />,
      },
      {
        path: 'checkout',
        element: <CheckoutPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
      {
        path: "admin/products",
        element: <AdminProductPage />,
      },
      {
        path: "admin/orders",
        element: <ManageOrdersPage />,
      },
      {
        path: "admin/reviews",
        element: <ManageReviewsPage />,
      },
      {
        path: "/admin/users",
        element: <ManageUsersPage />,
      }
    ],
  },
  {
    path: "auth/",
    element: <AuthLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: "signin",
        element: <SignInPage />,
      },
      {
        path: "signup",
        element: <SignUpPage />,
      }
    ],
  },
];

const router = createBrowserRouter(routes);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
