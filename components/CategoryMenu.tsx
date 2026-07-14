// *********************
// Role of the component: Category wrapper that will contain title and category items
// Name of the component: CategoryMenu.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <CategoryMenu />
// Input parameters: no input parameters
// Output: section title and category items
// *********************

import React from "react";
import CategoryItem from "./CategoryItem";
import { categoryMenuList } from "@/lib/utils";
import Heading from "./Heading";

const CategoryMenu = () => {
  return (
    <div className="relative overflow-hidden bg-herb-700 py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-herb-900/30 to-transparent" />
      <Heading title="SHOP BY NEED" />
      <div className="max-w-screen-2xl mx-auto py-10 gap-x-5 px-16 max-md:px-10 gap-y-5 grid grid-cols-5 max-lg:grid-cols-3 max-md:grid-cols-2 max-[450px]:grid-cols-1">
        {categoryMenuList.map((item) => (
          <CategoryItem title={item.title} key={item.id} href={item.href}>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-herb-700 text-xl font-black text-herb-50 shadow-inner">
              {item.title.slice(0, 2).toUpperCase()}
            </span>
          </CategoryItem>
        ))}
      </div>
    </div>
  );
};

export default CategoryMenu;
