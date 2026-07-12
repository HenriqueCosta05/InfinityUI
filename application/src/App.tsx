import { useState } from "react";
import { CategoryRail } from "@/components/CategoryRail/CategoryRail";
import { CartButton } from "@/features/cart/CartButton";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { Search } from "@/features/search/Search";
import { SettingsButton } from "@/features/settings/SettingsButton";
import { SettingsPanel } from "@/features/settings/SettingsPanel";
import { ProductFeed } from "@/views/ProductFeed/ProductFeed";

const App = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <>
      <Search />
      <CategoryRail
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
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
