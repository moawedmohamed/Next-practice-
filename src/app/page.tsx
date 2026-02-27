import { memo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const Navigation = memo(function Navigation() {
  return (
    <div className="flex flex-col items-center gap-8">
      <Link href={"/about"} prefetch>AboutPage</Link>
      <Link href={"/products"} prefetch>products</Link>
      <Link href={"/products/search"} prefetch>search</Link>
      <Link href={"/login"} prefetch>login</Link>
      <Link href={"/register"} prefetch>register</Link>
    </div>
  );
});

export default function Home() {
  return (
    <div>
      <h1>hello</h1>
      <Navigation />
    </div>
  );
}
