"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, TrendingUp, UserRound, FileSpreadsheet, LogOut } from "lucide-react";
import styles from "./header.module.css";
import Image from "next/image";

export function Header() {
  const pathname = usePathname();

  const menuItems = [
    { label: "Home", href: "/", icon: <Home size={18} /> }
  ];

  return (
    <header className={styles.headerContainer}>
      <div className={styles.logoContainer}>
        <Link href="/"> <h1 className={styles.title}>Sistema de Autoria</h1> </Link>
      </div>

      <nav className={styles.navList}>
        <ul>
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${styles.navLink} ${
                  pathname === item.href ? styles.activeLink : ""
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
