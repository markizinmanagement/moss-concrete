import { HelmetProvider } from "react-helmet-async";
import { Link, RouterProvider, createBrowserRouter } from "react-router-dom";
import { AppProviders, SiteChrome } from "./components/site-chrome";
import { portfolioData } from "./data/content";
import { AboutPage } from "./pages/about-page";
import { ContactPage } from "./pages/contact-page";
import { HomePage } from "./pages/home-page";
import { PortfolioPage } from "./pages/portfolio-page";
import { ReviewsPage } from "./pages/reviews-page";
import { ServicesPage } from "./pages/services-page";

const AppErrorBoundary = () => (
  <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
    <div className="max-w-md space-y-4 text-center">
      <p className="section-kicker">{portfolioData.site.ui.errorTitle}</p>
      <h1 className="font-display text-4xl font-black uppercase tracking-tight">
        {portfolioData.site.ui.errorBody}
      </h1>
      <Link
        className="inline-flex rounded-full bg-brand px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.25em] text-ink"
        to="/"
      >
        {portfolioData.site.ui.backHome}
      </Link>
    </div>
  </div>
);

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <SiteChrome />,
      errorElement: <AppErrorBoundary />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "portfolio", element: <PortfolioPage /> },
        { path: "about", element: <AboutPage /> },
        { path: "services", element: <ServicesPage /> },
        { path: "reviews", element: <ReviewsPage /> },
        { path: "contact", element: <ContactPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);

function App() {
  return (
    <HelmetProvider>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </HelmetProvider>
  );
}

export default App;
