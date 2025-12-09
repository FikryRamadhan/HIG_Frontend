import React from 'react';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import LandingPage from './features/landing/pages/LandingPage';
import LoginPage from './features/auth/pages/LoginPage';
import DashboardPage from './features/dashboard/pages/DashboardPage';
// Updated imports for moved pages
import ProductPage from './features/products/pages/ProductPage'; 
import StockManagementPage from './features/stock-management/pages/StockManagementPage';
import PurchaseOrderPage from './features/purchase-orders/pages/PurchaseOrderPage'; 

import ProtectedRoute from './app/router/ProtectedRoute'; 
import PublicOnlyRoute from './app/router/PublicOnlyRoute'; 
import DashboardLayout from './features/dashboard/components/DashboardLayout'; 

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: (
      <PublicOnlyRoute>
        <LoginPage />
      </PublicOnlyRoute>
    ),
  },
  {
    path: "/dashboard", 
    element: (
      <ProtectedRoute>
        <DashboardLayout /> 
      </ProtectedRoute>
    ),
    children: [ 
      {
        index: true, 
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <ProductPage />,
      },
      {
        path: "stock-management",
        element: <StockManagementPage />,
      },
      {
        path: "purchase-orders",
        element: <PurchaseOrderPage />,
      },
    ],
  },
]);

const App: React.FC = () => {
  return (
    <RouterProvider router={router} />
  );
};

export default App;
