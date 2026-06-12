import CustomerSignupForm from "@/app/_components/forms/CustomerSignupForm/CustomerSignupForm";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FDFDFD] text-[#1A1C1E] flex items-center justify-center py-6 px-4 relative overflow-hidden font-sans">
      
      <div className="absolute top-[-15%] left-[-10%] w-[35%] h-[35%] bg-[#1F5C80]/3 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[25%] h-[25%] bg-gray-100 rounded-full blur-3xl opacity-70" />

      <div className="w-full max-w-6xl mx-auto relative z-10">
        {/* تم تغيير items-center إلى items-start لرفع المحتوى لأعلى */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* القسم الأيسر: تم إضافة lg:pt-10 ليعطي بداية أنيقة ومتناسقة مع ارتفاع الكارد */}
          <div className="lg:col-span-6 flex flex-col space-y-5 text-center lg:text-left items-center lg:items-start lg:pt-10">
            
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-gray-100 shadow-sm transition-all hover:border-gray-200 cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1F5C80]/70 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1F5C80]"></span>
              </span>
              <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-500">
                Join the movement
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1A1C1E] leading-[1.05] tracking-tighter">
              Empowering <br /> 
              <span className="text-[#1F5C80]">Egyptian</span> <br /> 
              brands.
            </h2>
            
            <p className="text-gray-500 text-base md:text-lg max-w-md font-normal leading-relaxed pt-2">
              The premier destination to discover and support local excellence. 
              Crafted in Egypt, delivered to your home.
            </p>
          </div>

          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end mt-10 lg:mt-0 relative">
            <div className="absolute inset-0 -m-6 bg-[#1F5C80]/4 rounded-[3rem] blur-2xl z-0" />

            <div className="relative w-full max-w-md z-10">
              <div className="relative bg-white rounded-[1.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 p-6 md:p-8">
                
                <div className="mb-8">
                  <h4 className="text-3xl font-bold text-gray-950 mb-2 tracking-tight">
                    Get Started
                  </h4>
                  <p className="text-gray-500 text-base">
                    Create your account to start exploring.
                  </p>
                </div>

                <div className="w-full">
                  <CustomerSignupForm />
                </div>

                <p className="mt-8 text-center text-[10px] text-gray-400 uppercase tracking-[0.25em] font-medium border-t border-gray-100 pt-5">
                  © {new Date().getFullYear()} Brandy Platform
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}