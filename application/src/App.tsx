import { useState } from "react";
import { CartButton } from "@/features/cart/CartButton";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { ProductFeed } from "@/views/ProductFeed/ProductFeed";

const App = () => {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <ProductFeed />
      <CartButton onClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default App;
