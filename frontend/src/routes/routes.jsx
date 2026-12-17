import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Dashboard from "../components/dashboard/Dashboard";
import DashBoardHome from "../components/dashboard/dashboardHome/DashboardHome";
import ProtectedRoute from "../Protectedrout/ProtectedRoute";
import CreatePost from "../components/dashboard/createPost/createPost";
import AuthRoute from "../authroute/AuthRoute";
import EditPost from "../components/dashboard/editpost/EditPost"


export const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthRoute><Home/></AuthRoute>
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  }
  , {
    path: "/dashboard",
    element: <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>,
    children: [
      {
        path: "/dashboard",
        element: <DashBoardHome />
      },
      {
        path: "/dashboard/createpost",
        element: <CreatePost />
      },
      {
        path:"/dashboard/updatepost/:id",
        element:<EditPost/>
      }
    ]
  }

]);