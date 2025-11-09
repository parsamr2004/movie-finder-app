import { createBrowserRouter } from "react-router";
import App from "./App";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import DetailsPage from "./pages/DetailsPage";
import SearchPage from "./pages/SearchPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: ":explore",
        Component: ExplorePage,
      },
      {
        path: ":explore/:id",
        Component: DetailsPage,
      },
      {
        path: "search",
        Component: SearchPage,
      },
    ],
  },
]);

export default router;
