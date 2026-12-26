import { Suspense } from "react";
import { useLocation } from "react-router-dom";
import useScrollToTop from "../hooks/useScrollToTop";
import PageLoader from "../components/ui/Loader/PageLoader";
import FlowerCelebration from "../components/ui/FlowerCelebration";
import Navbar from "../components/layout/Navbar/Navbar";
import FlowerFooter from "../components/layout/Footer/Footer";

export const RouteShell = ({ children }) => {
  const { pathname } = useLocation();
  const showSiteChrome = pathname !== "/login";
  const needsNavbarOffset = pathname !== "/" && pathname !== "/shop";
  useScrollToTop();

  return (
    <>
      {showSiteChrome && <Navbar />}
      {showSiteChrome && needsNavbarOffset && (
        <div aria-hidden="true" className="h-16 md:h-[72px]" />
      )}
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
      <FlowerCelebration />
      {showSiteChrome && <FlowerFooter />}
    </>
  );
};
