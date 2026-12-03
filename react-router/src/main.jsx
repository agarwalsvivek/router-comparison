import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Link, Outlet } from "react-router-dom";

// Top-level layout: the <Outlet /> is where the matched child route renders.
function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <Outlet />
    </div>
  );
}

// Nested layout: renders its own sub-navigation, then an <Outlet /> for its children.
function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
        <Link to="/dashboard">Overview</Link> |{" "}
        <Link to="/dashboard/settings">Settings</Link>
      </nav>
      <Outlet />
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <h1>Hello World</h1> },
      { path: "about", element: <h1>About</h1> },
      {
        path: "dashboard",
        element: <Dashboard />,
        children: [
          { index: true, element: <p>Overview page</p> },
          { path: "settings", element: <p>Settings page</p> },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
