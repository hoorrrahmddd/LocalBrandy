"use client"
import { getOrCreateSession, createSession } from "@/app/api/userBehavior.api";
import Cookies from "js-cookie";
import { removeBrandRequest, removeTokens, removeUserInfo } from "@/app/server/auth.actions";
import { setAuthInfo } from "@/app/store/slices/auth.slice";
import { LayoutDashboard, User, Package, PlusSquare, ShoppingBag, LogOut, Store, MessageCircle } from "lucide-react"
import Link from "next/link";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export type Tab = "dashboard" | "profile" | "inventory" | "add-product" | "my-brand" | "orders" | "messages"

const NAV_ITEMS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "Profile", icon: User },
  { id: "inventory", label: "My Products", icon: Package },
  { id: "add-product", label: "Add Product", icon: PlusSquare },
  { id: "my-brand", label: "My Brand", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "messages", label: "Messages", icon: MessageCircle },
]

interface SidebarProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const dispatch = useDispatch();

  function logOut() {
    removeTokens();
    removeUserInfo();
    removeBrandRequest();
    dispatch(setAuthInfo({ isAuthinticated: false, userInfo: null }));
  }

  return (
    // تعديل السطر ده: أصبح sticky top-0 h-screen لمنع التغطية على المحتوى
    <aside className="sticky top-0 left-0 z-40 w-72 flex flex-col justify-between py-8 bg-white border-r border-gray-100 h-screen shrink-0">
      <div className="w-full">
        
        {/* هيدر البراند الأنيق */}
        <div className="px-6 pb-6 mb-4 flex md:justify-start justify-center border-b border-gray-50">
          <div className="inline-flex items-center gap-3 px-3 py-2 rounded-xl bg-[#1F5C80]/5 w-full">
            <div className="w-9 h-9 rounded-lg bg-[#1F5C80] flex items-center justify-center shrink-0 shadow-sm">
              <Store className="w-4 h-4 text-white" />
            </div>
            <div className="text-left hidden md:block truncate">
              <p className="text-xs font-bold tracking-wider uppercase text-[#1F5C80]">
                Brandy Partner
              </p>
              <p className="text-[10px] text-gray-400 font-light truncate">Control Panel</p>
            </div>
          </div>
        </div>

        {/* قائمة الأزرار المودرن المتطابقة مع ستايل الكاستمر */}
        <nav className="px-3 space-y-1.5 flex flex-col w-full">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => onTabChange(id)}
                title={label}
                aria-label={label}
                className={`
                  w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 uppercase text-xs group relative cursor-pointer
                  ${isActive
                    ? "text-[#1F5C80] bg-[#1F5C80]/5 font-bold"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }
                `}
              >
                {/* خط المؤشر الجانبي الـ Premium عند الـ Active */}
                {isActive && (
                  <span className="absolute left-0 top-3 bottom-3 w-1 bg-[#1F5C80] rounded-r-full" />
                )}

                <Icon 
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? "text-[#1F5C80]" : "text-gray-400 group-hover:text-gray-600"
                  }`} 
                />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* زر الـ Logout السفلي الفخم */}
      <div className="px-3 w-full mt-auto">
        <Link
          onClick={() => logOut()}
          href={'/login'}
          title="Sign Out"
          aria-label="Sign out"
          className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wide text-gray-500 hover:text-red-600 hover:bg-red-50/50 transition-all duration-150"
        >
          <LogOut className="w-4 h-4 shrink-0 text-gray-400 group-hover:text-red-600" />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  )
}