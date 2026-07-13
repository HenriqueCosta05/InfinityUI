import { useState } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary/ErrorBoundary";
import { CartButton } from "@/features/cart/CartButton";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { Search } from "@/features/search/Search";
import { SettingsButton } from "@/features/settings/SettingsButton";
import { SettingsPanel } from "@/features/settings/SettingsPanel";
import { ProductFeed } from "@/views/ProductFeed/ProductFeed";

const App = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <ErrorBoundary section="search">
        <Search />
      </ErrorBoundary>
      <ErrorBoundary section="product feed">
        <ProductFeed />
      </ErrorBoundary>
      <SettingsButton onClick={() => setSettingsOpen(true)} />
      <ErrorBoundary section="settings">
        <SettingsPanel
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
        />
      </ErrorBoundary>
      <CartButton onClick={() => setCartOpen(true)} />
      <ErrorBoundary section="cart">
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </ErrorBoundary>
    </>
  );
};

export default App;
