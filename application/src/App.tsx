import { useState } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary/ErrorBoundary";
import { CartButton } from "@/features/cart/CartButton";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { SettingsButton } from "@/features/settings/SettingsButton";
import { SettingsPanel } from "@/features/settings/SettingsPanel";
import { ProductFeed } from "@/views/ProductFeed/ProductFeed";
import { styled } from "@mui/material/styles";

const AppRoot = styled("div", { name: "AppRoot" })({
  position: "relative",
  height: "100vh",
  width: "100vw",
  overflow: "hidden",
});

const FloatingControls = styled("div", { name: "FloatingControls" })({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: 10,
  pointerEvents: "none",
  "& > *": {
    pointerEvents: "auto",
  },
});

const App = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <AppRoot>
      <FloatingControls>
        <ErrorBoundary section="cart">
          <CartButton onClick={() => setCartOpen(true)} />
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        </ErrorBoundary>
        <ErrorBoundary section="settings">
          <SettingsButton onClick={() => setSettingsOpen(true)} />
          <SettingsPanel
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
          />
        </ErrorBoundary>
      </FloatingControls>
      <ErrorBoundary section="product feed">
        <ProductFeed />
      </ErrorBoundary>
    </AppRoot>
  );
};

export default App;
