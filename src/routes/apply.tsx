import { useEffect } from "react";
import { PROVIDER_PORTAL_URL } from "../data/contentData";

export default function Route() {
  useEffect(() => {
    window.location.replace(PROVIDER_PORTAL_URL);
  }, []);

  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
      <p style={{ color: "#785A46" }}>
        Redirecting to Affiliate Provider Portal...{" "}
        <a href={PROVIDER_PORTAL_URL} style={{ color: "#C9952E", fontWeight: 700 }}>
          Click here if not redirected.
        </a>
      </p>
    </div>
  );
}
