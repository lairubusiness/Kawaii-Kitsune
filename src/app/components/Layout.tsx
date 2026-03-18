import { Outlet } from 'react-router';
import { useState } from 'react';
import { Header } from './Header';
import { CartSheet } from './CartSheet';
import { Footer } from './Footer';
import { NewsBar } from './NewsBar';
import { ScrollToTop } from './ScrollToTop';
import { CursorGlow } from './CursorGlow';

export function Layout() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <CursorGlow />
      <NewsBar />
      <Header onCartOpen={() => setCartOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
      <ScrollToTop />
    </div>
  );
}