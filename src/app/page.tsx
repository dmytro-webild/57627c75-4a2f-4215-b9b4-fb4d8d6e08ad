"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="large"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Solutions",
          id: "#services",
        },
        {
          name: "Network",
          id: "#metrics",
        },
        {
          name: "Partners",
          id: "#social-proof",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Masarat Tayybah"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Powering Movement Across Saudi Arabia."
      description="مسارات طيبة delivers premium diesel and petroleum solutions with precision, reliability, and industrial-scale efficiency."
      imageSrc="http://img.b2bpic.net/free-photo/vintage-landscape-photo_23-2149728862.jpg"
      showBlur={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-successful-businessman-manager-ceo-holding-tablet-walking-through-warehouse-storage-area-looking-towards-shelves_342744-1499.jpg",
          alt: "Executive manager",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businesswoman-working-warehouse_329181-12853.jpg",
          alt: "Logistics coordinator",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smart-indian-engineer-man-wearing-safety-helmet-doing-stock-tick-check-cardboard-stock-product-management-factory-warehouse-background_609648-1393.jpg",
          alt: "Senior site engineer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-successful-middle-aged-manager-businessman-holding-tablet-computer-large-warehouse-organizing-distribution_342744-1548.jpg",
          alt: "Operations director",
        },
        {
          src: "http://img.b2bpic.net/free-photo/professional-portrait-positive-smiling-industrial-worker_74855-5110.jpg",
          alt: "Site supervisor",
        },
      ]}
      avatarText="Trusted by 500+ industrial leaders"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Industrial Excellence at Scale."
      description={[
        "Founded on the principles of speed and precision, we bridge the gap between energy supply and infrastructure demand.",
        "Our logistics network provides unmatched reliability for the Kingdom's most critical projects.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Legacy Supply Chain Issues",
          "Operational Inefficiency",
          "Logistics Bottlenecks",
        ],
      }}
      positiveCard={{
        items: [
          "Real-time Tracking",
          "Automated Bulk Supply",
          "Nationwide Coverage",
        ],
      }}
      title="Industrial Infrastructure Solutions"
      description="End-to-end management of fuel supply chains."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "500+",
          description: "Delivery Trucks Active",
        },
        {
          id: "m2",
          value: "24/7",
          description: "Operational Readiness",
        },
        {
          id: "m3",
          value: "99.9%",
          description: "Delivery Precision",
        },
      ]}
      title="Logistics Data Matrix"
      description="Real-time monitoring across our nationwide fleet."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Premium Diesel S-10",
          price: "Scale-dependent",
          variant: "Industrial Grade",
          imageSrc: "http://img.b2bpic.net/free-photo/blank-cargo-truck-road_23-2151751317.jpg",
        },
        {
          id: "p2",
          name: "Bulk Logistics Fuel",
          price: "On Request",
          variant: "Volume Focused",
          imageSrc: "http://img.b2bpic.net/free-photo/4x4-richtersveld-park_181624-23340.jpg",
        },
        {
          id: "p3",
          name: "Infrastructure Support",
          price: "Project Based",
          variant: "24/7 Support",
          imageSrc: "http://img.b2bpic.net/free-photo/oil-rigs-sunset-created-with-generative-ai-technology_185193-110081.jpg",
        },
        {
          id: "p4",
          name: "Mobile Tanker Service",
          price: "Custom",
          variant: "Flexible",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-scene-with-warehouse-logistics-operations_23-2151468809.jpg",
        },
        {
          id: "p5",
          name: "Refinery Logistics",
          price: "Custom",
          variant: "Scale Focused",
          imageSrc: "http://img.b2bpic.net/free-photo/truck-logistics-operation-dusk_23-2151468840.jpg",
        },
        {
          id: "p6",
          name: "Safety-First Fleet",
          price: "Custom",
          variant: "Compliance Ready",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-aerial-drone-shot-narrow-desert-road-with-car-side-road_181624-3251.jpg",
        },
      ]}
      title="Infrastructure Supply Catalog"
      description="High-performance petroleum and fuel solutions for industrial needs."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={true}
      names={[
        "Saudi Aramco",
        "NEOM Logistics",
        "Red Sea Global",
        "National Infrastructure",
        "Energy Corp",
        "Kingdom Logistics",
        "Gulf Industrial Co",
      ]}
      title="Industrial Partners"
      description="Fueling the largest projects in the Kingdom."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ahmed Al-Harbi",
          handle: "@infrastructure_lead",
          testimonial: "Exceptional precision in supply chain delivery.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smart-indian-engineer-man-wearing-safety-helmet-doing-stock-tick-check-cardboard-stock-product-management-factory-warehouse-background_609648-1401.jpg",
        },
        {
          id: "2",
          name: "Sarah Mansour",
          handle: "@energy_dev",
          testimonial: "Reliability at a scale we have never seen before.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-workman-wearing-white-hard-hat_1303-26649.jpg",
        },
        {
          id: "3",
          name: "Khalid Saeed",
          handle: "@logistics_ops",
          testimonial: "The best infrastructure partner for fuel logistics.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-talks-business-phone_482257-96757.jpg",
        },
        {
          id: "4",
          name: "Omar Fayed",
          handle: "@refinery_man",
          testimonial: "Unbeatable operational readiness and safety.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-holding-clipboard_23-2149214304.jpg",
        },
        {
          id: "5",
          name: "Layla Hassan",
          handle: "@procurement_dir",
          testimonial: "Truly a billion-dollar industrial experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-working-warehouse_329181-12782.jpg",
        },
      ]}
      showRating={true}
      title="Partner Feedback"
      description="Why we are trusted by the Kingdom's elite operators."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get Started"
      title="Power The Future Together."
      description="Ready to scale your industrial energy requirements? Contact our leadership team today."
      buttons={[
        {
          text: "Start Inquiry",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Masarat Tayybah"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
