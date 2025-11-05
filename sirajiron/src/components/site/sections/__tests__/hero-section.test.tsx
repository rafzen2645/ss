import { render, screen } from "@testing-library/react";
import HeroSection from "@/components/site/sections/hero-section";

describe("HeroSection", () => {
  it("renders headline and CTAs", () => {
    render(
      <HeroSection
        locale="en"
        data={{
          headline: "Siraj Iron Pvt. Ltd.",
          subheadline: "Precision steel fabrication",
          ctaPrimary: { label: "Explore", href: "/services" },
          ctaSecondary: { label: "Contact", href: "/contact" },
        }}
        heroImage={{ url: "https://example.com/image.jpg", altText: "Factory" }}
      />,
    );

    expect(screen.getByText("Siraj Iron Pvt. Ltd.")).toBeInTheDocument();
    expect(screen.getByText("Precision steel fabrication")).toBeInTheDocument();
    expect(screen.getByText("Explore")).toBeInTheDocument();
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });
});
