// *********************
// Role of the component: Simple H2 heading component
// Name of the component: Heading.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <Heading title={title} />
// Input parameters: { title: string }
// Output: h2 heading title with some styles 
// *********************

import React from 'react'

const Heading = ({ title, tone = "light" } : { title: string; tone?: "light" | "dark" }) => {
  return (
    <h2 className={`${tone === "dark" ? "text-herb-900" : "text-white"} text-7xl font-extrabold text-center mt-20 max-lg:text-5xl`}>{ title }</h2>
  )
}

export default Heading
