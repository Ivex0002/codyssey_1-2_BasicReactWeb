import { BrowserRouter, Route, Routes } from "react-router-dom";
import { routes } from "./routes/route";
import { MainLayout } from "./components/layout/MainLayout";
import { Init } from "./components/Init";

export function App() {
  return (
    <>
      <Init />
      <BrowserRouter
      // basename="/codyssey_1-2_BasicReactWeb"
      >
        <Routes>
          <Route element={<MainLayout />}>
            {Object.entries(routes).map(
              ([key, { path, component: Component }]) => (
                <Route key={key} path={path} element={<Component />} />
              ),
            )}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
// docker start
