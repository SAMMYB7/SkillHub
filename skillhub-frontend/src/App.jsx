import { Toaster } from "react-hot-toast";
import AppRouter from "./router/AppRouter.jsx";

function App() {
  return (
    <>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#111111",
            color: "#f5f5f5",
            fontWeight: "500",
            borderRadius: "10px",
            padding: "16px 20px",
            border: "1px solid #262626",
            boxShadow: "0 12px 24px rgba(0, 0, 0, 0.35)",
          },
          success: {
            style: {
              background: "#062e16",
              border: "1px solid #166534",
              color: "#dcfce7",
            },
            iconTheme: {
              primary: "#22c55e",
              secondary: "#dcfce7",
            },
          },
          error: {
            style: {
              background: "#450a0a",
              border: "1px solid #991b1b",
              color: "#fee2e2",
              boxShadow: "0 12px 24px rgba(0, 0, 0, 0.35)",
            },
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fee2e2",
            },
          },
          loading: {
            style: {
              background: "#18181b",
              border: "1px solid #3f3f46",
              color: "#f4f4f5",
            },
          },
        }}
      />
    </>
  );
}

export default App;
