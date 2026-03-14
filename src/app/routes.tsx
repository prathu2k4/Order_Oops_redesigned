import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { OrderTracking } from "./pages/OrderTracking";
import { InfoPage } from "./pages/InfoPage";
import { RootLayout } from "./components/RootLayout";
import { Button } from "./components/ui/button";
import { useNavigate } from "react-router";

function NotFound() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-6">Page not found</p>
        <Button onClick={() => navigate('/')} className="bg-primary hover:bg-primary/90">
          Go to Home
        </Button>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/cart",
        Component: Cart,
      },
      {
        path: "/checkout",
        Component: Checkout,
      },
      {
        path: "/tracking",
        Component: OrderTracking,
      },
      {
        path: "/about",
        Component: InfoPage,
      },
      {
        path: "/restaurants",
        Component: InfoPage,
      },
      {
        path: "/contact",
        Component: InfoPage,
      },
      {
        path: "/careers",
        Component: InfoPage,
      },
      {
        path: "/terms",
        Component: InfoPage,
      },
      {
        path: "/privacy",
        Component: InfoPage,
      },
      {
        path: "/refund",
        Component: InfoPage,
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);