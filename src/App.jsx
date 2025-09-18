import React from "react";
import Navbar from "./components/Navbar";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import AboutPage from "./pages/AboutPage";
// import ContactPage from './pages/ContactPage'
import RootLayout from "./layout/RootLayout";
import ContactLayout from "./layout/ContactLayout";
import ContactInfo from "./components/ContactInfo";
import ContactForm from "./components/ContactForm";
import NotFound from "./components/NotFound";
import JobsLayout from "./layout/JobsLayout";
import JobsPage, { jobsLoader } from "./pages/JobsPage";
import JobDetail, { JobDetailLoader } from "./components/JobDetail";
import Error from "./components/Error";

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductPage />} />
        <Route path="about" element={<AboutPage />} />
        // Nested Routes
        <Route path="contact" element={<ContactLayout />}>
          <Route path="info" element={<ContactInfo />} />
          <Route path="form" element={<ContactForm />} />
        </Route>

        //RouterLoader
        <Route path="jobs" element={<JobsLayout />} errorElement={<Error />}>
            <Route index element={<JobsPage />} loader={jobsLoader} />
              <Route
                path=":id"
                element={<JobDetail />}
                loader={JobDetailLoader}
              />
        </Route>
        // Error Page
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;
