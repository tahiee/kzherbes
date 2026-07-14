// *********************
// Role of the component: Category Item that will display category icon, category name and link to the category
// Name of the component: CategoryItem.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <CategoryItem title={title} href={href} ><Image /></CategoryItem>
// Input parameters: CategoryItemProps interface
// Output: Category icon, category name and link to the category
// *********************

import Link from "next/link";
import React, { type ReactNode } from "react";

interface CategoryItemProps {
  children: ReactNode;
  title: string;
  href: string;
}

const CategoryItem = ({ title, children, href }: CategoryItemProps) => {
  return (
    <Link href={href} className="group">
      <div className="relative flex min-h-36 flex-col items-center justify-center gap-y-3 overflow-hidden rounded-lg border border-herb-100 bg-herb-50 px-4 py-6 text-herb-900 shadow-sm transition duration-300 group-hover:-translate-y-2 group-hover:bg-white group-hover:shadow-2xl">
        <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brass transition duration-300 group-hover:scale-x-100" />
        <div className="transition duration-300 group-hover:scale-110">{children}</div>

        <h3 className="font-semibold text-xl">{title}</h3>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-herb-700 opacity-0 transition group-hover:opacity-100">
          Shop now
        </p>
      </div>
    </Link>
  );
};

export default CategoryItem;
