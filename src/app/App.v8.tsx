import { RouterProvider } from "react-router";
import { ThemeProvider } from "./components/ThemeProvider";
import { ProgramProvider } from "./programContext";
import { router } from "./routes.v8";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ProgramProvider>
        <RouterProvider router={router} />
      </ProgramProvider>
    </ThemeProvider>
  );
}
