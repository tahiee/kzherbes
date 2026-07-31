// *********************
// Role of the component: Header component
// Name of the component: Header.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <Header />
// Input parameters: no input parameters
// Output: Header component
// *********************

"use client";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import HeaderTop from "./HeaderTop";
import Image from "next/image";
import SearchInput from "./SearchInput";
import Link from "next/link";

import CartElement from "./CartElement";
import NotificationBell from "./NotificationBell";
import HeartElement from "./HeartElement";
import { signOut, useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import apiClient from "@/lib/api";
import { categoryMenuList } from "@/lib/utils";
import { FaBars, FaXmark, FaUser } from "react-icons/fa6";

const Header = () => {
  const { data: session } = useSession();
  const pathname = usePathname();
  const { wishlist, setWishlist, wishQuantity } = useWishlistStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success("Logout successful!");
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // getting all wishlist items by user id
  const getWishlistByUserId = async (id: string) => {
    const response = await apiClient.get(`/api/wishlist/${id}`, {
      cache: "no-store",
    });
    const wishlist = await response.json();
    const productArray: {
      id: string;
      title: string;
      price: number;
      image: string;
      slug: string;
      stockAvailabillity: number;
    }[] = [];

    return; // temporary disable wishlist fetching while the issue is being resolved

    wishlist.map((item: any) =>
      productArray.push({
        id: item?.product?.id,
        title: item?.product?.title,
        price: item?.product?.price,
        image: item?.product?.mainImage,
        slug: item?.product?.slug,
        stockAvailabillity: item?.product?.inStock,
      }),
    );

    setWishlist(productArray);
  };

  // getting user by email so I can get his user id
  const getUserByEmail = async () => {
    if (session?.user?.email) {
      apiClient
        .get(`/api/users/email/${session?.user?.email}`, {
          cache: "no-store",
        })
        .then((response) => response.json())
        .then((data) => {
          getWishlistByUserId(data?.id);
        });
    }
  };

  useEffect(() => {
    getUserByEmail();
  }, [session?.user?.email, wishlist.length]);

  return (
    <header className="sticky top-0 z-40 border-b border-herb-100 bg-white/95 shadow-sm backdrop-blur">
      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          isScrolled ? "max-h-0 opacity-0" : "max-h-32 opacity-100"
        }`}
      >
        <HeaderTop />
      </div>
      {pathname.startsWith("/admin") === false && (
        <>
          <div
            className={`mx-auto flex max-w-screen-2xl items-center justify-between gap-6 px-16 transition-all duration-300 ease-in-out max-[1320px]:px-12 max-lg:px-6 max-sm:px-4 ${
              isScrolled ? "h-16 max-lg:h-14" : "h-24 max-lg:h-auto max-lg:py-3"
            }`}
          >
            <Link
              href="/"
              className="group relative right-5 block max-[1023px]:right-0"
            >
              <Image
                src="/knerbs-logo.png"
                width={260}
                height={120}
                alt="KZ Herbs & Pansar Store logo"
                priority
                className={`rounded-2xl object-contain transition-all duration-300 ease-in-out group-hover:scale-105 ${
                  isScrolled
                    ? "h-10 w-24 max-sm:h-9 max-sm:w-20"
                    : "h-20 w-52 max-lg:h-14 max-lg:w-36 max-sm:h-12 max-sm:w-32"
                }`}
              />
            </Link>
            <div className="hidden flex-1 justify-center lg:flex">
              <SearchInput />
            </div>
            <div className="flex items-center gap-x-8 max-lg:gap-x-4 max-sm:gap-x-3">
              {session ? (
                <div className="dropdown dropdown-end hidden lg:block">
                  <div
                    tabIndex={0}
                    role="button"
                    className="flex items-center gap-x-2 rounded-full border border-herb-100 px-4 py-2 text-sm font-semibold text-herb-900 transition hover:border-herb-700 hover:text-herb-700"
                  >
                    <FaUser />
                    Account
                  </div>
                  <ul
                    tabIndex={0}
                    className="dropdown-content menu z-50 mt-3 w-52 rounded-2xl border border-herb-100 bg-white p-2 shadow-xl"
                  >
                    {session.user?.role === "admin" && (
                      <li>
                        <Link href="/admin">Dashboard</Link>
                      </li>
                    )}
                    <li>
                      <Link href="/notifications">Notifications</Link>
                    </li>
                    <li onClick={handleLogout}>
                      <a>Logout</a>
                    </li>
                  </ul>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hidden items-center rounded-full bg-herb-700 px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-brass hover:text-herb-900 lg:flex"
                >
                  Login
                </Link>
              )}
              <NotificationBell />
              <HeartElement wishQuantity={wishQuantity} />
              <CartElement />
              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="text-2xl text-herb-900 lg:hidden"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <FaXmark /> : <FaBars />}
              </button>
            </div>
          </div>

          <div className="px-4 pb-3 lg:hidden">
            <SearchInput />
          </div>

          <div
            className={`overflow-hidden border-herb-100 transition-[max-height] duration-300 ease-in-out lg:hidden ${
              mobileMenuOpen ? "max-h-[36rem] border-t" : "max-h-0"
            }`}
          >
            <nav className="flex flex-col gap-y-1 bg-herb-50 px-6 py-4">
              <Link
                href="/"
                className="rounded-lg px-3 py-2.5 font-semibold text-herb-900 hover:bg-white"
              >
                Home
              </Link>
              <Link
                href="/shop"
                className="rounded-lg px-3 py-2.5 font-semibold text-herb-900 hover:bg-white"
              >
                Shop All
              </Link>
              <div className="mt-1 grid grid-cols-2 gap-1">
                {categoryMenuList.slice(0, 6).map((category) => (
                  <Link
                    key={category.id}
                    href={category.href}
                    className="rounded-lg px-3 py-2 text-sm text-herb-900/80 hover:bg-white"
                  >
                    {category.title}
                  </Link>
                ))}
              </div>
              <div className="mt-3 border-t border-herb-100 pt-3">
                {session ? (
                  <>
                    {session.user?.role === "admin" && (
                      <Link
                        href="/admin"
                        className="block rounded-lg px-3 py-2.5 font-semibold text-herb-900 hover:bg-white"
                      >
                        Dashboard
                      </Link>
                    )}
                    <Link
                      href="/notifications"
                      className="block rounded-lg px-3 py-2.5 font-semibold text-herb-900 hover:bg-white"
                    >
                      Notifications
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full rounded-lg px-3 py-2.5 text-left font-semibold text-error hover:bg-white"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="block rounded-full bg-herb-700 px-6 py-3 text-center text-sm font-bold uppercase tracking-wide text-white shadow-sm hover:bg-brass hover:text-herb-900"
                  >
                    Login
                  </Link>
                )}
              </div>
            </nav>
          </div>
        </>
      )}
      {pathname.startsWith("/admin") === true && (
        <div className="flex justify-between h-32 bg-white items-center px-16 max-[1320px]:px-10  max-w-screen-2xl mx-auto max-[400px]:px-5">
          <Link href="/">
            <Image
              src="/knerbs-new.png"
              width={220}
              height={100}
              alt="KZ Herbs & Pansar Store logo"
              className="h-20 w-44 rounded-xl object-contain"
            />
          </Link>
          <div className="flex gap-x-5 items-center">
            <NotificationBell />
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="w-10">
                <Image
                  src="/randomuser.jpg"
                  alt="random profile photo"
                  width={30}
                  height={30}
                  className="w-full h-full rounded-full"
                />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
              >
                <li>
                  <Link href="/admin">Dashboard</Link>
                </li>
                <li>
                  <a>Profile</a>
                </li>
                <li onClick={handleLogout}>
                  <a href="#">Logout</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
