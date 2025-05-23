// src/components/layout/Layout.tsx
import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

// Props interface for the Layout component
interface LayoutProps {
  children: ReactNode;
}

// Main layout component that wraps all pages
// It includes the Navbar and Footer to maintain consistent layout across pages
const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;