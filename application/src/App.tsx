import { useState } from "react";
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
      <Search />
      <ProductFeed />
      <SettingsButton onClick={() => setSettingsOpen(true)} />
      <SettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
      <CartButton onClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default App;
