
import { CartProvider } from "./context/cartContext";
import AppRouter from "./router/appRouter";

export default function App() {
  return (
    <CartProvider>
      <AppRouter />
    </CartProvider>
  )
}

