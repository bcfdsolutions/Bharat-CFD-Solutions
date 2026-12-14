import type { Metadata } from "next";
import HomeHeader from "@/app/components/home/HomeHeader";
import HomeFooter from "@/app/components/home/HomeFooter";
import NotFoundExperience from "@/app/components/NotFoundExperience";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Bharat CFD Solutions",
  description:
    "The requested page could not be found within the Bharat CFD Solutions domain. Return to the homepage or explore our CFD engineering services.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <HomeHeader />
      <main id="main-content">
        <NotFoundExperience />
      </main>
      <HomeFooter />
    </>
  );
}
