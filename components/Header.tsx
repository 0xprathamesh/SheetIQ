"use client";

import {
  User,
  FileText,
  LogOut,
  Settings,
  CreditCard,
  History,
  Lock,
} from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { MdOutlineQueryStats } from "react-icons/md";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const nav_links = [
  { hash: "features", key: "features", label: "Features" },
  { hash: "pricing", key: "pricing", label: "Pricing" },
  { hash: "faq", key: "faq", label: "FAQ" },
];

const Header = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const pathname = usePathname();
  return (
    <div className=" fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
      <div className="container max-w-[1400px] mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 ">
            <MdOutlineQueryStats className="h-6 w-6 text-primary" />
            <Link href="/" className="cursor-pointer">
              <span className="font-bold text-xl">SheetIQ</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {nav_links.map((link) => (
              <Link
                href={{ pathname: "/", hash: link.hash }}
                key={link.key}
                className="text-sm leading-5 font-medium hover:text-[#0159b2] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {status === "authenticated" ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden md:flex items-center gap-2 cursor-pointer"
                >
                  {pathname === "/dashboard" ? (
                    <Link href="/">
                      <span>Home</span>
                    </Link>
                  ) : (
                    <Link href="/dashboard">
                      <span>Dashboard</span>
                    </Link>
                  )}
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                      {session?.user?.image ? (
                        <Image
                          src={session.user.image}
                          alt="User Avatar"
                          width={32}
                          height={32}
                          className="rounded-full"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                          {session?.user?.name?.[0] ||
                            session?.user?.email?.[0] ||
                            "U"}
                        </div>
                      )}
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {session?.user?.name || "User"}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {session?.user?.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/history" className="cursor-pointer">
                        <History className="mr-2 h-4 w-4" />
                        <span>History</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/billing" className="cursor-pointer">
                        <CreditCard className="mr-2 h-4 w-4" />
                        <span>Billing</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />

            
                    <DropdownMenuItem asChild>
                      <Link href="/forgot-password" className="cursor-pointer">
                        <Lock className="mr-2 h-4 w-4" />
                        <span>Forgot Password</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={() => signOut({ callbackUrl: "/" })}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="hidden md:flex items-center gap-2 cursor-pointer"
                onClick={() => router.push("/login")}
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </Button>
            )}

            {status !== "authenticated" ? (
              <>
                <Button
                  size="sm"
                  className="flex items-center gap-2 bg-sky-700 hover:bg-sky-600 "
                >
                  <FileText className="h-4 w-4" />
                  <span>Try Free</span>
                </Button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
