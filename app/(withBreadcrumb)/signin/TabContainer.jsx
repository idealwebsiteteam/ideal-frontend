"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";

const TabContainer = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // Get tab from query param, default to 'login'
  const activeTab = searchParams.get("tab") || "login";

  // Function to update the query parameter
  const handleTabChange = (tab) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", tab);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div>
      <div className="tab-header flex">
        <button
          onClick={() => handleTabChange("login")}
          className={`font-heading grow p-4 font-2xl border-b-2 ${activeTab === "login" ? "border-brand-primary text-brand-primary" : "border-gray-300 text-black"
            }`}
        >
          Signin
        </button>
        <button
          onClick={() => handleTabChange("signup")}
          className={`font-heading grow p-4 font-2xl border-b-2 ${activeTab === "signup" ? "border-brand-primary text-brand-primary" : "border-gray-300 text-black"
            }`}
        >
          Signup
        </button>
      </div>
      <div className="p-5">
        {activeTab === "login" ? <LoginForm /> : <SignUpForm />}
      </div>
    </div>
  );
};

export default TabContainer;
