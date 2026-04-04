import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext"; // ✅ IMPORTANT
import AnimatedRoutes from "@/routes/AnimatedRoutes";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;