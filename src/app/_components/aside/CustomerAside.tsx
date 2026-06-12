"use client";
import { AppState } from "@/app/store/store";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

export default function CustomerAside() {
  const pathName = usePathname();

  const { isAuthinticated, userInfo } = useSelector(
    (appState: AppState) => appState.auth,
  );

  return (
    <nav className="bg-white border-r border-gray-100 py-8 md:w-72 shrink-0 flex flex-col justify-between min-h-screen">
      <div className="w-full">
        
        {/* هيدر الحساب */}
        <div className="px-8 py-6 text-center md:text-start border-b border-gray-50 mb-4">
          <p className="text-[#1f5c80] uppercase leading-loose font-bold text-lg pb-0 tracking-wide">
            Brandy Member
          </p>
          <p className="text-sm font-light text-gray-400 truncate mt-0.5">{userInfo?.email}</p>
        </div>
        
        {/* قائمة اللينكات */}
        <ul className="px-3 space-y-1.5 flex flex-col *:cursor-pointer *:transition-all *:uppercase *:text-xs *:tracking-wider *:font-semibold">
          
          <Link
            href={"profile"}
            className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-200 relative ${
              pathName === "/customerAccount/profile" 
                ? "text-[#1F5C80] bg-[#1F5C80]/5 font-semibold" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            {pathName === "/customerAccount/profile" && (
              <span className="absolute left-0 top-3 bottom-3 w-1 bg-[#1F5C80] rounded-r-full" />
            )}
            {/* هنا تم تغيير الأيقونة لشكل بروفايل مستخدم مودرن وأنيق */}
            <i className="fa-regular fa-user text-base"></i>
            <span>Profile</span>
          </Link>
          
          <Link
            href={"dashboard"}
            className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-200 relative ${
              pathName === "/customerAccount/dashboard" 
                ? "text-[#1F5C80] bg-[#1F5C80]/5 font-semibold" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            {pathName === "/customerAccount/dashboard" && (
              <span className="absolute left-0 top-3 bottom-3 w-1 bg-[#1F5C80] rounded-r-full" />
            )}
            <i className="fa-solid fa-chart-line text-base"></i>
            <span>Dashboard</span>
          </Link>
          
          <Link
            href={"orders"}
            className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-200 relative ${
              pathName === "/customerAccount/orders" 
                ? "text-[#1F5C80] bg-[#1F5C80]/5 font-semibold" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            {pathName === "/customerAccount/orders" && (
              <span className="absolute left-0 top-3 bottom-3 w-1 bg-[#1F5C80] rounded-r-full" />
            )}
            <i className="fa-solid fa-bag-shopping text-base"></i>
            <span>My Orders</span>
          </Link>
         
          <Link
            href={"brandRequest"}
            className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-200 relative ${
              pathName === "/customerAccount/brandRequest" 
                ? "text-[#1F5C80] bg-[#1F5C80]/5 font-semibold" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            {pathName === "/customerAccount/brandRequest" && (
              <span className="absolute left-0 top-3 bottom-3 w-1 bg-[#1F5C80] rounded-r-full" />
            )}
            <i className="fa-regular fa-paper-plane text-base"></i> 
            <span>Brand Request</span>
          </Link>
          
          <Link
            href={"messages"}
            className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-200 relative ${
              pathName === "/customerAccount/messages" 
                ? "text-[#1F5C80] bg-[#1F5C80]/5 font-semibold" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            {pathName === "/customerAccount/messages" && (
              <span className="absolute left-0 top-3 bottom-3 w-1 bg-[#1F5C80] rounded-r-full" />
            )}
            <i className="fa-solid fa-message text-base"></i> 
            <span>Chats</span>
          </Link>

        </ul>
      </div>

      {/* الـ Footer السفلي */}
      <div className="px-8 mt-auto pt-6 border-t border-gray-50 hidden md:block">
        <p className="text-[9px] text-gray-300 uppercase tracking-[0.2em] font-medium">
          Premium Experience
        </p>
      </div>
    </nav>
  );
}