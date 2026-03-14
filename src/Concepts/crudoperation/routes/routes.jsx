import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import Login from "../pages/Login";
import Contact from "../pages/Contact";
import Registration from "../pages/Register";
import Register from "../pages/Register";
import PrivateRouting from "../privaterouting/PrivateRouting";
import UserDashboard from "../dashboard/UserDashboard";
import DashboardHome from "../dashboard/dashboardpages/DashboardHome";
import Profile from "../dashboard/dashboardpages/Profile";
import UpdateStatus from "../UpdateStatus/UpdateStatus";
import AddNotes from "../dashboard/dashboardpages/AddNotes";
import AllNotes from "../dashboard/dashboardpages/AllNotes";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: (
          <UpdateStatus>
            <Home />
          </UpdateStatus>
        ),
      },

      {
        path: "/about",
        element: <About />,
      },

      {
        path: "/contact",
        element: <Contact />,
      },
      // {
      //   path: "/register",
      //   element: <Register />,
      // },
      {
        path: "/dashboard",
        element: (
          <PrivateRouting>
            <UserDashboard />
          </PrivateRouting>
        ),
        children: [
          {
            index: true,
            element: <DashboardHome />,
          },
          {
            path: "/dashboard/profile/:userId",
            element: <Profile />,
          },
          {
            path: "/dashboard/addnotes/:userId",
            element: <AddNotes />,
          },
          {
            path: "/dashboard/allnotes/:userId",
            element: <AllNotes />,
          },
          {
            path: "/dashboard/updatenote/:userId/:noteId",
            element: <UpdateNote />,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
