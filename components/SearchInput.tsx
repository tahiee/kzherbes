// *********************
// Role of the component: Search input element located in the header but it can be used anywhere in your application
// Name of the component: SearchInput.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <SearchInput />
// Input parameters: no input parameters
// Output: form with search input and button
// *********************

"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { sanitize } from "@/lib/sanitize";

const SearchInput = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const router = useRouter();

  // function for modifying URL for searching products
  const searchProducts = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Sanitize the search input before using it in URL
    const sanitizedSearch = sanitize(searchInput);
    router.push(`/search?search=${encodeURIComponent(sanitizedSearch)}`);
    setSearchInput("");
  };

  return (
    <form className="flex w-full max-w-2xl justify-center max-sm:max-w-full" onSubmit={searchProducts}>
      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search herbs, spices, oils..."
        className="input input-bordered h-11 w-[70%] rounded-l-full rounded-r-none border-herb-100 bg-herb-50 text-sm outline-none focus:border-herb-700 focus:outline-none max-sm:h-10 max-sm:w-full max-sm:text-xs"
      />
      <button type="submit" className="btn h-11 rounded-l-none rounded-r-full border-herb-700 bg-herb-700 px-8 text-sm text-white hover:border-herb-800 hover:bg-herb-800 max-sm:h-10 max-sm:px-5 max-sm:text-xs">
        Search
      </button>
    </form>
  );
};

export default SearchInput;
