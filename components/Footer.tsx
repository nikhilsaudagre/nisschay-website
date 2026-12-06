"use client";

import Link from "next/link";
import { siteConfig, getStudioLocation } from "@/lib/siteConfig";
import { IconType } from "react-icons";
import { FaLinkedinIn, FaTwitter, FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer() {

    return (
        <footer
            className="relative text-white pt-16 sm:pt-20 pb-8 overflow-hidden font-inter"
            style={{
                background:
                    "linear-gradient(180deg, rgb(3, 10, 26) 0%, rgb(5, 22, 60) 32%, rgb(8, 48, 136) 66%, rgb(7, 91, 250) 100%)",
                borderTopLeftRadius: "40px",
                borderTopRightRadius: "40px",
            }}
        >
            {/* Hero-matching Luminous Radiant Core */}
            <div
                className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[900px] sm:w-[1200px] h-[380px] pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 65% 55% at 50% 60%, rgba(56, 189, 248, 0.52) 0%, rgba(7, 91, 250, 0.34) 35%, transparent 75%)",
                }}
                aria-hidden="true"
            />

            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
                {/* Main 4-Column Content Grid with Balanced Pacing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 pb-14">
                    {/* Column 1: Brand & Plain-English Summary */}
                    <div className="lg:col-span-4 space-y-5">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
                            aria-label="Nisschay Home"
                        >
                            <svg
                                width="30"
                                height="30"
                                viewBox="0 0 64 64"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 50V30C16 20.0589 23.1634 12 32 12C40.8366 12 48 20.0589 48 30V50H37.5V30.5C37.5 26.3579 35.0376 23 32 23C28.9624 23 26.5 26.3579 26.5 30.5V50H16Z"
                                    fill="#FFFFFF"
                                />
                            </svg>
                            <span className="text-[22px] font-extrabold tracking-[-0.03em] text-white font-display">
                                nisschay
                            </span>
                        </Link>

                        <p className="text-blue-100/85 text-sm leading-relaxed max-w-[310px] font-normal">
                            Nisschay builds custom business software, modern websites, and AI automation that help companies save time and grow online.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-2.5 pt-1">
                            <SocialIcon icon={FaLinkedinIn} href="#" label="LinkedIn" />
                            <SocialIcon icon={FaTwitter} href="#" label="Twitter" />
                            <SocialIcon icon={FaGithub} href="#" label="GitHub" />
                            <SocialIcon icon={FaInstagram} href="#" label="Instagram" />
                        </div>
                    </div>

                    {/* Column 2: Company Links */}
                    <nav className="lg:col-span-2" aria-label="Company links">
                        <h3 className="text-[11px] font-mono font-bold tracking-[0.2em] text-sky-300 uppercase mb-5">
                            Company
                        </h3>
                        <ul className="space-y-3 text-sm text-sky-50/90 font-normal">
                            <li>
                                <Link href="/" className="hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-white transition-colors">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/portfolio" className="hover:text-white transition-colors">
                                    Portfolio
                                </Link>
                            </li>
                            <li>
                                <Link href="/portfolio#faq" className="hover:text-white transition-colors">
                                    FAQ
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-white transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Column 3: SEO-Clear Services */}
                    <nav className="lg:col-span-3" aria-label="Services links">
                        <h3 className="text-[11px] font-mono font-bold tracking-[0.2em] text-sky-300 uppercase mb-5">
                            Services
                        </h3>
                        <ul className="space-y-3 text-sm text-sky-50/90 font-normal">
                            <li>
                                <Link
                                    href="/services?service=web-saas#service-breakdown"
                                    className="hover:text-white transition-colors"
                                >
                                    Website &amp; Web Development
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services?service=mobile-apps#service-breakdown"
                                    className="hover:text-white transition-colors"
                                >
                                    Mobile App Development
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services?service=ai-automation#service-breakdown"
                                    className="hover:text-white transition-colors"
                                >
                                    AI &amp; Business Automation
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services?service=cloud-devops#service-breakdown"
                                    className="hover:text-white transition-colors"
                                >
                                    Cloud &amp; DevOps Support
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services?service=ui-ux-design#service-breakdown"
                                    className="hover:text-white transition-colors"
                                >
                                    UI/UX Product Design
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services?service=custom-software#service-breakdown"
                                    className="hover:text-white transition-colors"
                                >
                                    Custom Software &amp; ERP
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Column 4: Contact & Quick Action */}
                    <div className="lg:col-span-3 space-y-5">
                        <div>
                            <h3 className="text-[11px] font-mono font-bold tracking-[0.2em] text-sky-300 uppercase mb-5">
                                Contact
                            </h3>
                            <ul className="space-y-3 text-sm text-white/95 font-normal">
                                <li>
                                    <a
                                        href={`mailto:${siteConfig.email}`}
                                        className="hover:text-sky-200 transition-colors"
                                    >
                                        {siteConfig.email}
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                                        className="hover:text-sky-200 transition-colors"
                                    >
                                        {siteConfig.phone}
                                    </a>
                                </li>
                                <li className="text-sky-200/90 text-xs pt-0.5">
                                    {getStudioLocation()}
                                </li>
                            </ul>
                        </div>

                        <div className="pt-1">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-sky-50 text-[#07142F] text-xs font-bold font-outfit shadow-xs transition-all active:scale-95"
                            >
                                <span>Book Free Consultation</span>
                                <span aria-hidden="true">&rarr;</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-3 text-blue-100/85 text-xs font-normal">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                        <p>&copy; {new Date().getFullYear()} Nisschay. All rights reserved.</p>
                        <span className="text-white/30">|</span>
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                    </div>
                    <p className="text-xs text-sky-100/80">
                        Custom Software &middot; Modern Websites &middot; AI Automation
                    </p>
                </div>
            </div>

            {/* Subtle Oversized Brand Watermark */}
            <div
                className="text-center font-display font-black tracking-[-0.05em] leading-[0.76] text-[76px] sm:text-[116px] lg:text-[152px] text-white/[0.06] mt-6 select-none pointer-events-none"
                aria-hidden="true"
            >
                nisschay
            </div>
        </footer>
    );
}

function SocialIcon({
    icon: Icon,
    href,
    label,
}: {
    icon: IconType;
    href: string;
    label: string;
}) {
    return (
        <a
            href={href}
            aria-label={label}
            className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/90 hover:bg-white hover:text-[#07142F] transition-all duration-200"
        >
            <Icon size={14} />
        </a>
    );
}
