"use client";
import { signin } from "@/app/api/auth.api";
import { loginForm, loginSchema } from "@/app/schema/login.schema";
import { setTokens, setUserInfo } from "@/app/server/auth.actions";
import { setAuthInfo } from "@/app/store/slices/auth.slice";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Mail, Lock, Loader2, ArrowRight } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { handleSubmit, register, formState } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  async function handleSignin(values: loginForm) {
    try {
      const data = await signin(values);
      setTokens(data.token, data.refreshToken);
      setUserInfo(data.email, data.userType);
      dispatch(
        setAuthInfo({
          isAuthinticated: true,
          userInfo: { email: data.email, userType: data.userType },
        })
      );
      
      toast.success("Welcome back!");
      
      setTimeout(() => {
        if (data.userType === "BrandOwner") {
          router.push("/ownerAccount");
        } else if (data.userType === "Admin") {
          router.push("/adminAccount");
        } else {
          router.push("/");
        }
      }, 2000);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  }

  return (
    <form className="w-full space-y-5" onSubmit={handleSubmit(handleSignin)}>
      <div className="space-y-4">
        
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-0.5" htmlFor="form-email">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Mail size={16} strokeWidth={2} />
            </div>
            <input
              id="form-email"
              type="email"
              placeholder="Hoor@gmail.com"
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#1F5C80] focus:ring-2 focus:ring-[#1F5C80]/10 outline-none transition-all shadow-xs"
              {...register("email")}
            />
          </div>
          {formState.errors.email && (
            <p className="text-red-500 text-[11px] mt-1 ml-0.5 font-medium">
              {formState.errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <div className="flex justify-between items-center pl-0.5">
            <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider" htmlFor="form-password">
              Password
            </label>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Lock size={16} strokeWidth={2} />
            </div>
            <input
              id="form-password"
              type="password"
              placeholder="********"
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#1F5C80] focus:ring-2 focus:ring-[#1F5C80]/10 outline-none transition-all shadow-xs"
              {...register("password")}
            />
          </div>
          {formState.errors.password && (
            <p className="text-red-500 text-[11px] mt-1 ml-0.5 font-medium">
              {formState.errors.password.message}
            </p>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <button
        disabled={formState.isSubmitting}
        className="w-full bg-[#1F5C80] hover:bg-[#2874A1] text-white font-bold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm shadow-sm hover:shadow-md active:scale-[0.99] disabled:opacity-70 group mt-3 cursor-pointer"
      >
        {formState.isSubmitting ? (
          <Loader2 className="animate-spin" size={18} />
        ) : (
          <>
            <span>Sign In</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

      {/* Footer Link */}
      <div className="pt-2 flex items-center justify-center gap-1.5 text-xs">
        <span className="text-gray-400">New Here?</span>
        <Link 
          href="/register" 
          className="text-[#1F5C80] font-bold hover:underline underline-offset-4 transition-all"
        >
          Join Brandy
        </Link>
      </div>
    </form>
  );
}