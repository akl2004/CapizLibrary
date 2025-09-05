import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Login from "./pages/Login";
import BookList from "./components/Admin/BookList";
import BookForm from "./components/Admin/BookForm";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./components/Admin/AdminDashboard";
import AdminLayout from "./components/Layout/AdminLayout";
import Patron from "./components/pages/Patron";
import Cataloging from "./components/pages/Cataloging";
import Accession from "./components/pages/Accession";
import Circulation from "./components/pages/Circulation";
import Attendance from "./components/pages/Attendance";
import Reports from "./components/pages/Reports";
import BookDetails from "./components/pages/BookDetails";
import CopyInformation from "./components/pages/CopyInformation";

const router = createBrowserRouter([
  //   {
  //     path: "/",
  //     element: <Login />,
  //   },
  {
    path: "/admindashboard",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<AdminDashboard />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/patron",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<Patron />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/cataloging",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<Cataloging />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/cataloging/:id",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<BookDetails />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/cataloging/:id/copies/:copyId", // ✅ nested under the same book
    element: (
      <ProtectedRoute>
        <AdminLayout content={<CopyInformation />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/accession",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<Accession />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/circulation",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<Circulation />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/attendance",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<Attendance />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/reports",
    element: (
      <ProtectedRoute>
        <AdminLayout content={<Reports />} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/books",
    element: (
      <ProtectedRoute>
        <BookList />
      </ProtectedRoute>
    ),
  },
  {
    path: "/books/add",
    element: (
      <ProtectedRoute>
        <BookForm />
      </ProtectedRoute>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
