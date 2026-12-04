import { createHashRouter } from "react-router";
import HomePage from "../app/HomePage";
import NotFoundPage from "../app/NotFoundPage";
import ProjectDetailPage from "../app/ProjectDetailPage";
import RootLayout from "../app/RootLayout";

export const router = createHashRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFoundPage message="문제가 발생했습니다." />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/projects/:slug", element: <ProjectDetailPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
