// src/features/dashboard/components/DashboardSidebar.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';

import { HomeIcon, Package, Layers, ShoppingCart } from 'lucide-react'; // Example icons

const DashboardSidebar: React.FC = () => {
  const navItems = [
    {
      name: 'Dashboard',
      icon: HomeIcon,
      path: '/dashboard',
    },
    {
      name: 'Products',
      icon: Package,
      path: '/dashboard/products',
    },
    {
      name: 'Stock Management',
      icon: Layers,
      path: '/dashboard/stock-management',
    },
    {
      name: 'Purchase Orders',
      icon: ShoppingCart,
      path: '/dashboard/purchase-orders',
    },
  ];

  return (
    <div className="flex h-full max-h-screen flex-col gap-2 p-4">
      <div className="flex h-16 items-center border-b px-4 lg:px-6">
        <NavLink to="/dashboard" className="flex items-center gap-2 font-semibold">
          <Package className="h-6 w-6" />
          <span className="">Admin Panel</span>
        </NavLink>
      </div>
      <nav className="grid items-start gap-2 text-sm font-medium lg:px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${
                isActive ? 'bg-muted text-primary' : ''
              }`
            }
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default DashboardSidebar;
