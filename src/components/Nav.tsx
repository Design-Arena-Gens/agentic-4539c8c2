"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "???????" },
  { href: "/accounts", label: "???? ????????" },
  { href: "/journal", label: "???? ???????" },
  { href: "/reports", label: "????????" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="nav">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={pathname === l.href ? "" : ""}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
