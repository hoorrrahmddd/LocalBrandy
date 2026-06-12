"use client";
import { removeBrandRequest, removeTokens, removeUserInfo } from "@/app/server/auth.actions";
import { setAuthInfo } from "@/app/store/slices/auth.slice";
import { AppState } from "@/app/store/store";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

export default function AdminAside() {
  const pathName = usePathname();

    const { isAuthinticated, userInfo } = useSelector(
    (appState: AppState) => appState.auth,
  );
   const dispatch = useDispatch();
  function logOut() {
  
      removeTokens();
      removeUserInfo();
      removeBrandRequest();
      dispatch(setAuthInfo({ isAuthinticated: false, userInfo: null }));
  
  }

  return (
    <nav className="bg-[ #F0F9FF] py-4 md:w-70 shrink-0 min-h-screen">
      <div className="px-8 py-6 text-center md:text-start">
        <p className="text-[#1f5c80] uppercase leading-loose font-semibold text-lg pb-0 ">
          Brandy Admin
        </p>
        <p className="text-sm font-light text-[#1f5c80]">{userInfo?.email}</p>
      </div>
      <ul className="py-8 *:cursor-pointer *:transition-all *:uppercase *:text-sm *:tracking-wider *:py-6 *:px-8 *:font-semibold">
  <Link href={"dashboard"} className={`w-full ${pathName === "/adminAccount/dashboard" ? "text-[#1c1c19] bg-white border-l-4 border-[#1f5c80]" : "text-[#1f5c80]"}`}>
    <i className="fa-solid fa-chart-line mr-3"></i>
    <span>Dashboard</span>
  </Link>

  <Link href={"registerationRequest"} className={`w-full ${pathName === "/adminAccount/registerationRequest" ? "text-[#1c1c19] bg-white border-l-4 border-[#1f5c80]" : "text-[#1f5c80]"}`}>
    <i className="fa-solid fa-user-check mr-3"></i>
    <span>Brand Request</span>
  </Link>

  {/* Logout - أصبح بنفس الشكل الآن */}
  <Link onClick={() => logOut()} href={'/login'} title="Sign Out" aria-label="Sign out" className={`w-full ${pathName === "" ? "text-[#1c1c19] bg-white border-l-4 border-[#1f5c80]" : "text-[#1f5c80]"}`}>
    <i className="fa-solid fa-arrow-right-from-bracket mr-3"></i>
    <span>Logout</span>
  </Link>
</ul>
    </nav>
  );
}
