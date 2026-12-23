import type { MetaFunction } from "react-router";
import { AboutPage } from "../pages/AboutPage";

export const meta: MetaFunction = () => {
  return [
    { title: "About sBLOOM | Digital Growth & Lead Generation Partner" },
    {
      name: "description",
      content:
        "sBLOOM helps businesses across every industry attract the right audience, generate qualified leads, and achieve sustainable growth through strategic digital marketing, creative content, and high-performing websites.",
    },
    { property: "og:title", content: "About sBLOOM | Digital Growth & Lead Generation Partner" },
    {
      property: "og:description",
      content:
        "sBLOOM helps businesses across every industry attract the right audience, generate qualified leads, and achieve sustainable growth.",
    },
  ];
};

export default function Route() {
  return <AboutPage />;
}
