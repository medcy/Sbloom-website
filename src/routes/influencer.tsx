import type { MetaFunction } from "react-router";
import { InfluencerLandingPage } from "../pages/InfluencerLandingPage";

export const meta: MetaFunction = () => {
  return [
    { title: "Influencer Module | Influencer Collaboration Platform | sBLOOM" },
    {
      name: "description",
      content:
        "Discover influencers, launch campaigns, manage collaborations and track performance — all in one platform.",
    },
    {
      property: "og:title",
      content: "Influencer Module | Influencer Collaboration Platform | sBLOOM",
    },
    {
      property: "og:description",
      content:
        "Discover influencers, launch campaigns, manage collaborations and track performance — all in one platform.",
    },
  ];
};

export default function Route() {
  return <InfluencerLandingPage />;
}
