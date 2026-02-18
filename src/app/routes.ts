import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Community } from "./pages/Community";
import { WriteToDoctor } from "./pages/WriteToDoctor";
import { Customize } from "./pages/Customize";
import { Login } from "./pages/Login";
import { Notifications } from "./pages/Notifications";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "community",
        Component: Community,
      },
      {
        path: "doctor",
        Component: WriteToDoctor,
      },
      {
        path: "customize",
        Component: Customize,
      },
      {
        path: "notifications",
        Component: Notifications,
      },
      {
        path: "settings",
        Component: Settings,
      },
    ],
  },
]);
