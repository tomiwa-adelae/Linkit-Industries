import { ChevronRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  {
    icon: Facebook,
    url: "www.facebook.com",
    label: "Facebook",
  },
  {
    icon: Instagram,
    url: "www.instagram.com",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    url: "www.linkedin.com",
    label: "Linkedin",
  },
];

const page = () => {
  const year = new Date().getFullYear();
  return (
    <div className="container">
      <header className="flex pt-6 items-center justify-between gap-4">
        <Link href="/">
          <h3
            className={`hover:text-[#9D5E2F] transition-all md:block text-3xl uppercase font-semibold`}
          >
            Linkit Industries
          </h3>
        </Link>
        <div className="flex items-center justify-end gap-4">
          {socialLinks.map(({ icon, url, label }, index) => {
            const Icon = icon;
            return (
              <Button
                key={index}
                size="icon"
                variant="ghost"
                className="hover:text-[#9D5E2F] transition-all bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
                asChild
              >
                <a href={url}>
                  <Icon />
                </a>
              </Button>
            );
          })}
        </div>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-2 gap-4 py-10">
        <div className="flex flex-col items-start justify-center">
          <h1 className="font-bold text-4xl lg:text-5xl">
            Get notified <br />
            <span className="text-[#9D5E2F] text-5xl lg:text-6xl">
              when we launch.
            </span>
          </h1>
          <p className="text-base font-medium mb-4 mt-4">
            We are going to launch our website very soon. Stay tuned.
          </p>
          <Button className="bg-[#9D5E2F] w-full h-14 hover:bg-[#9D5E2F]/90 shadow-[0_3px_10px_rgb(0,0,0,0.2)]">
            <Mail />
            Notify me
          </Button>
        </div>
        <img
          src={
            "https://www.celtinvestments.com/_next/image?url=%2Fassets%2Fimages%2Fshowcase-img.png&w=2048&q=75"
          }
          alt="Africa Map in a wooden pattern"
          className="h-auto w-auto"
        />
      </main>
      <footer className="w-full transition-all py-6 text-center font-medium uppercase text-xs">
        <p className="container">
          &copy; {year} Linkit Industries. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default page;
