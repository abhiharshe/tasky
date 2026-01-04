"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useState } from "react";
import {
    Bell as BellIcon,
    Sun as SunIcon,
    Moon as MoonIcon,
    Menu as MenuIcon,
} from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

interface HeaderProps {
    logo: string;
    projectTitle: string;
    user: {
        name: string;
        role: string;
        email: string;
        avatarUrl?: string;
    };
    onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    logo,
    projectTitle,
    user,
    onToggleSidebar,
}) => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // we need mounted before reading theme
    useState(() => {
        setMounted(true);
    }, []);

    return (
        <header className="flex items-center justify-between px-6 py-3 bg-white dark:bg-gray-900 shadow">
            {/* LEFT: Logo + Sidebar */}
            <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" onClick={onToggleSidebar}>
                    <MenuIcon className="h-6 w-6 text-gray-700 dark:text-gray-200" />
                </Button>

                <Link href="/" className="flex items-center gap-2">
                    <Image
                        src={logo}
                        alt="Logo"
                        className="h-7 w-7 object-contain"
                    />
                    <span className="font-semibold text-lg text-gray-800 dark:text-gray-100">
                        {projectTitle}
                    </span>
                </Link>
            </div>

            {/* RIGHT: Icons + User Profile */}
            <div className="flex items-center space-x-5">
                {/* Notifications */}
                <Button variant="ghost" size="icon">
                    <BellIcon className="h-6 w-6 text-gray-700 dark:text-gray-200" />
                </Button>

                {/* Theme toggle */}
                {mounted && (
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                            setTheme(theme === "dark" ? "light" : "dark")
                        }
                    >
                        {theme === "dark" ? (
                            <SunIcon className="h-6 w-6 text-yellow-400" />
                        ) : (
                            <MoonIcon className="h-6 w-6 text-gray-700" />
                        )}
                    </Button>
                )}

                {/* User Profile Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            className="flex items-center space-x-2"
                        >
                            <Avatar>
                                <AvatarImage
                                    src={user.avatarUrl}
                                    alt={user.name}
                                />
                                <AvatarFallback>{user.name[0]}</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-56">
                        <div className="px-4 py-2">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {user.name}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-300">
                                {user.role}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                {user.email}
                            </p>
                        </div>

                        <DropdownMenuSeparator />

                        <DropdownMenuLabel>Account</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                            <Link href="/profile">Profile</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/change-password">Change Password</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/settings">Settings</Link>
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem asChild className="text-red-500">
                            <Link href="/logout">Logout</Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
};

export default Header;
