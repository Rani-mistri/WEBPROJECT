
"use client";

import {  Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations(); 
  const quickLinks: string[] = t.raw("footer.quickLinks") || [];

  return (
    <footer className="bg-brand-primary text-white px-6 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Link href="/">
              <Image src="/logo1.png" alt={t("footer.orgName")} width={100} height={40} className="h-16 w-auto" />
            </Link>
            <h2 className="text-lg font-semibold tracking-wide">
              {t("footer.orgName")}
            </h2>
          </div>

          <p className="text-sm text-gray-300 leading-relaxed">
            {t("footer.tagline")}
          </p>
        </div>

        {/* links */}
        <div>
          <h3 className="text-sm font-semibold mb-4 text-brand-accent">
            {t("footer.quickLinksTitle")}
          </h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {quickLinks.map((item, idx) => (
              <li
                key={idx}
                className="cursor-pointer transition hover:text-white hover:translate-x-1"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold mb-4 text-brand-accent">
            {t("footer.contactTitle")}
          </h3>

          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-center gap-2 hover:text-white transition">
              <Mail size={16} />
              <span>{t("footer.email")}</span>
            </div>

            <div className="flex items-center gap-2 hover:text-white transition">
              <Phone size={16} />
              <span>{t("footer.phone")}</span>
            </div>

            <div className="flex items-center gap-2 hover:text-white transition">
              <MapPin size={16} />
              <span>{t("footer.address")}</span>
            </div>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-sm font-semibold mb-4 text-brand-accent">
            {t("footer.supportTitle")}
          </h3>

          <p className="text-sm text-gray-300 mb-4">
            {t("footer.supportLead")}
          </p>

          <Button className="
            bg-brand-accent 
            px-5 py-2 
            rounded-full 
            text-sm font-semibold 
            hover:bg-brand-accent-hover 
            transition
          ">
            {t("footer.donateButton")}
          </Button>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/10 mt-10 pt-6 text-center text-xs text-gray-300">
        {t("footer.copyright")}
      </div>
    </footer>
  );
}