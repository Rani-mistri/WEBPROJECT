
"use client";

import { useEffect, useState } from "react";
import { Bars3Icon, ChevronDownIcon } from "@heroicons/react/24/outline";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Globe } from "lucide-react";

import { UserGroupIcon } from "@heroicons/react/24/solid";
import { BeakerIcon, HeartIcon, ShieldCheckIcon } from "lucide-react";

const iconMap: Record<string, any> = {
  UserGroupIcon,
  BeakerIcon,
  HeartIcon,
  ShieldCheckIcon,
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMobile, setOpenMobile] = useState<string | null>(null);

  const t = useTranslations();
  const menuSections: any[] = t.raw("menu.sections") || [];
  const donateLabel = t("menu.donateLabel");
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();


  const locales = [
    { value: "en", label: "English" },
    { value: "tr", label: "Türkçe" },
  ];

  const handleLocaleChange = (newLocale: string | null) => {
    if (newLocale) {
      router.replace(pathname, { locale: newLocale });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.7);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition ${isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between gap-4 lg:gap-0  md:justify-between lg:justify-between px-1 lg:px-8">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/logo1.png"
            alt="Logo"
            width={100}
            height={40}
            loading="eager"
            className="h-16 w-auto"
          />
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex gap-8">
          <NavigationMenu>
            <NavigationMenuList>
              {menuSections.map((section) => (
                <NavigationMenuItem key={section.title}>
                  <NavigationMenuTrigger
                    className={`text-sm font-semibold hover:text-brand-primary ${isScrolled ? "text-brand-primary" : "text-white"
                      }`}
                  >
                    {section.title}
                  </NavigationMenuTrigger>

                  <NavigationMenuContent>
                    <div className="w-112.5  grid gap-2">
                      {section.items.map((item: any) => {
                        const Icon = iconMap[item.icon];
                        return (
                          <NavigationMenuLink key={item.name}>
                            <Link href={item.href} className="p-2 rounded-md hover:bg-gray-100">
                              <div className="flex gap-4 items-center">
                                {Icon ? <Icon className="h-8 w-8" style={{ width: '24px', height: '24px' }} /> : null}
                                <div>
                                  <p className="font-semibold text-base">{item.name}</p>
                                  <p className="text-sm text-gray-500">{item.description}</p>
                                </div>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        );
                      })}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>

          </NavigationMenu>
        </div>


        {/* Donate */}
        <div className=" hidden lg:flex gap-8">
          <div>
            <Select value={locale} onValueChange={handleLocaleChange}>
              <SelectTrigger className={`text-sm font-semibold ${isScrolled ? "text-brand-primary" : "text-white"
                }`}>
                <Globe className="mr-2 h-2 w-2" />
                <SelectValue placeholder="Language">
                  {locales.find((l) => l.value === locale)?.label}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="bg-popover text-popover-foreground">
                {locales.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button className="  items-center gap-2 rounded-full px-8 py-3 font-semibold text-white hover:bg-brand-primary
              bg-brand-accent justify-center ">
            {donateLabel}
          </Button>
        </div>


        {/* Mobile */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger className={`${isScrolled ? "text-brand-primary" : "text-white "} mb-8`}>
              <Bars3Icon className="h-6 w-6 " />
            </SheetTrigger>

            <SheetContent side="right" className="w-full sm:max-w-sm p-6">
              {menuSections.map((section) => (
                <div key={section.title}>
                  <Button
                    onClick={() =>
                      setOpenMobile(openMobile === section.title ? null : section.title)
                    }
                    className=" flex justify-between w-full font-semibold py-2 bg-white text-brand-primary rounded-md hover:bg-gray-200 transition mt-5"
                  >
                    {section.title}
                    <ChevronDownIcon className="h-5 w-5 mb-2" />
                  </Button>

                  {openMobile === section.title && (
                    <div className="ml-4 mt-5 space-y-2">
                      {section.items.map((item: any) => (
                        <Link key={item.name} href={item.href} className="block text-gray-600 hover:brand-primary">
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <Button className=" items-center gap-2 rounded-full px-8 py-3 font-semibold text-white hover:bg-brand-primary
              bg-brand-accent justify-center ">
                {donateLabel}
              </Button>
              <div>
                <Select value={locale} onValueChange={handleLocaleChange}>
                  <SelectTrigger className="text-brand-primary">
                    <Globe className="mr-2 h-2 w-2" />
                    <SelectValue placeholder="Language">
                      {locales.find((l) => l.value === locale)?.label}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="bg-popover text-popover-foreground">
                    {locales.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}