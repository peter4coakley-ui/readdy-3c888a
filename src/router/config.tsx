import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import About from "../pages/about/page";
import Services from "../pages/services/page";
import MobileDetailingKailua from "../pages/mobile-detailing-kailua/page";
import CeramicCoatingOahu from "../pages/ceramic-coating-oahu/page";
import Contact from "../pages/contact/page";
import Booking from "../pages/booking/page";
import Review from "../pages/review/page";
import Blog from "../pages/blog/page";
import Faq from "../pages/faq/page";
import MobileCarDetailingCostHonolulu from "../pages/blog/posts/mobile-car-detailing-cost-honolulu/page";
import InteriorCarDetailingCostHonolulu from "../pages/blog/posts/interior-car-detailing-cost-honolulu/page";
import CeramicCoatingCostHonoluluHi from "../pages/blog/posts/ceramic-coating-cost-honolulu-hi/page";
import MobileCarDetailingVsCarWash from "../pages/blog/posts/mobile-car-detailing-vs-car-wash/page";
import CeramicCoatingVsWax from "../pages/blog/posts/ceramic-coating-vs-wax/page";
import HowOftenDetailCarHawaii from "../pages/blog/posts/how-often-detail-car-hawaii/page";
import HowToProtectCarPaintInHawaii from "../pages/blog/posts/how-to-protect-car-paint-in-hawaii/page";
import RemoveWaterSpotsFromCar from "../pages/blog/posts/remove-water-spots-from-car/page";
import WhatIsPaintCorrection from "../pages/blog/posts/what-is-paint-correction/page";
import MobileCarDetailingCostHawaii from "../pages/blog/posts/mobile-car-detailing-cost-hawaii/page";
import IsCeramicCoatingWorthIt from "../pages/blog/posts/is-ceramic-coating-worth-it/page";
import HowToGetSandOutOfCarOahu from "../pages/blog/posts/how-to-get-sand-out-of-car-oahu/page";
import RemovePetHairFromCarOahu from "../pages/blog/posts/remove-pet-hair-from-car-oahu/page";
import HeadlightRestorationOahu from "../pages/blog/posts/headlight-restoration-oahu/page";
import CarSmellsMustyHawaii from "../pages/blog/posts/car-smells-musty-hawaii/page";
import LeatherSeatCareHawaii from "../pages/blog/posts/leather-seat-care-hawaii/page";
import InteriorDetailVsDeepCleanOahu from "../pages/blog/posts/interior-detail-vs-deep-clean-oahu/page";
import MobileDetailingCondoApartmentOahu from "../pages/blog/posts/mobile-detailing-condo-apartment-oahu/page";
import DetailCarBeforeSellingOahu from "../pages/blog/posts/detail-car-before-selling-oahu/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/mobile-detailing-kailua",
    element: <MobileDetailingKailua />,
  },
  {
    path: "/ceramic-coating-oahu",
    element: <CeramicCoatingOahu />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/booking",
    element: <Booking />,
  },
  {
    path: "/review",
    element: <Review />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/faq",
    element: <Faq />,
  },
  {
    path: "/blog/mobile-car-detailing-cost-honolulu",
    element: <MobileCarDetailingCostHonolulu />,
  },
  {
    path: "/blog/interior-car-detailing-cost-honolulu",
    element: <InteriorCarDetailingCostHonolulu />,
  },
  {
    path: "/blog/ceramic-coating-cost-honolulu-hi",
    element: <CeramicCoatingCostHonoluluHi />,
  },
  {
    path: "/blog/mobile-car-detailing-vs-car-wash",
    element: <MobileCarDetailingVsCarWash />,
  },
  {
    path: "/blog/ceramic-coating-vs-wax",
    element: <CeramicCoatingVsWax />,
  },
  {
    path: "/blog/how-often-detail-car-hawaii",
    element: <HowOftenDetailCarHawaii />,
  },
  {
    path: "/blog/how-to-protect-car-paint-in-hawaii",
    element: <HowToProtectCarPaintInHawaii />,
  },
  {
    path: "/blog/remove-water-spots-from-car",
    element: <RemoveWaterSpotsFromCar />,
  },
  {
    path: "/blog/what-is-paint-correction",
    element: <WhatIsPaintCorrection />,
  },
  {
    path: "/blog/mobile-car-detailing-cost-hawaii",
    element: <MobileCarDetailingCostHawaii />,
  },
  {
    path: "/blog/is-ceramic-coating-worth-it",
    element: <IsCeramicCoatingWorthIt />,
  },
  {
    path: "/blog/how-to-get-sand-out-of-car-oahu",
    element: <HowToGetSandOutOfCarOahu />,
  },
  {
    path: "/blog/remove-pet-hair-from-car-oahu",
    element: <RemovePetHairFromCarOahu />,
  },
  {
    path: "/blog/headlight-restoration-oahu",
    element: <HeadlightRestorationOahu />,
  },
  {
    path: "/blog/car-smells-musty-hawaii",
    element: <CarSmellsMustyHawaii />,
  },
  {
    path: "/blog/leather-seat-care-hawaii",
    element: <LeatherSeatCareHawaii />,
  },
  {
    path: "/blog/interior-detail-vs-deep-clean-oahu",
    element: <InteriorDetailVsDeepCleanOahu />,
  },
  {
    path: "/blog/mobile-detailing-condo-apartment-oahu",
    element: <MobileDetailingCondoApartmentOahu />,
  },
  {
    path: "/blog/detail-car-before-selling-oahu",
    element: <DetailCarBeforeSellingOahu />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;