'use client';
import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Link } from "@heroui/link";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import {
  TwitterIcon,
  InstagramIcon,
  FacebookIcon,
} from "@/components/icons";
import { useCart } from "@/context/CartContext";
import { Button } from "@heroui/button";
import { ShoppingCart, User, LogOut, Package, Settings, ChevronDown } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';

// TypeScript interfaces
interface AvatarProps {
  src?: string | null;
  name?: string | null;
  size?: "sm" | "md";
  className?: string;
  alt?: string;
}

export const Navbar = () => {
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { data: session, status } = useSession();
  const router = useRouter();

  const handleMenuToggle = (): void => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = (): void => {
    setIsMenuOpen(false);
  };

  const handleLogout = async (): Promise<void> => {
    await signOut({ callbackUrl: '/Auth' });
  };

  const getUserInitials = (name: string | null | undefined): string => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleAuthNavigation = (): void => {
    const currentPath = window.location.pathname;
    const callbackUrl = currentPath === '/cart' || currentPath === '/checkout' 
      ? '/checkout' 
      : '/dashboard';
    
    router.push(`/Auth?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  };

  // Custom Avatar Component
  const Avatar: React.FC<AvatarProps> = ({ src, name, size = "sm", className = "", alt }) => {
    const sizeClasses = {
      sm: "w-8 h-8 text-sm",
      md: "w-10 h-10 text-base"
    };

    if (src) {
      return (
        <img
          src={src}
          alt={alt || name || 'User'}
          className={`${sizeClasses[size]} rounded-full object-cover ${className}`}
        />
      );
    }

    return (
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white flex items-center justify-center font-semibold ${className}`}>
        {getUserInitials(name)}
      </div>
    );
  };

  return (
    <HeroUINavbar maxWidth="xl" position="sticky" isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen}>
      <NavbarContent className="basis-1/5 md:basis-full" justify="start">
        <NavbarBrand as="div" className="gap-3 max-w-fit left-0 relative">
          <NextLink className="flex justify-start items-center gap-1" href="/">
            <Image src={'/logo.png'} alt="Jaivik" width={50} height={50} className="rounded-full" />
            <p className="font-bold text-inherit">Citizen Jaivik</p>
          </NextLink>
        </NavbarBrand>
        <ul className="hidden lg:flex gap-4 justify-start ml-2">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "data-[active=true]:text-primary data-[active=true]:font-medium text-xl",
                )}
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent className="hidden md:flex basis-1/5 md:basis-full" justify="end">
        <NavbarItem className="hidden md:flex gap-2">
          <Link isExternal aria-label="Instagram" href={siteConfig.links.instagram}>
            <InstagramIcon className="text-default-500" />
          </Link>
          <Link isExternal aria-label="Facebook" href={siteConfig.links.facebook}>
            <FacebookIcon className="text-default-500" />
          </Link>
          <Link isExternal aria-label="Twitter" href={siteConfig.links.twitter}>
            <TwitterIcon className="text-default-500" />
          </Link>
          <ThemeSwitch />
        </NavbarItem>
        
        {/* Cart Button */}
        <NavbarItem>
          <Link href="/cart">
            <Button color="primary" size="sm" variant="flat" className="relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="ml-1">Cart</span>
              {cart.length > 0 && (
                <span className="">
                  {cart.length}
                </span>
              )}
            </Button>
          </Link>
        </NavbarItem>

        {/* Authentication Section */}
        <NavbarItem>
          {status === 'loading' ? (
            <div className="w-8 h-8 animate-pulse bg-gray-200 rounded-full"></div>
          ) : session ? (
            <Menu as="div" className="relative inline-block text-left">
              <div>
                <MenuButton className="inline-flex items-center gap-2 px-3 py-2 hover:bg-default-100 rounded-xl transition-all duration-200 border-2 border-transparent hover:border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                  <Avatar
                    size="sm"
                    src={session.user?.image}
                    name={session.user?.name}
                    alt={session.user?.name || 'User'}
                    className="ring-2 ring-primary-100"
                  />
                  <span className="font-medium text-foreground hidden sm:block">
                    {session.user?.name?.split(' ')[0] || 'User'}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500 transition-transform duration-200 ui-open:rotate-180" />
                </MenuButton>
              </div>

              <MenuItems
                transition
                className="absolute right-0 z-[9999] mt-3 w-80 origin-top-right rounded-xl bg-white dark:bg-gray-800 shadow-xl ring-1 ring-black/5 dark:ring-white/10 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
              >
                <div className="py-2">
                  {/* Profile Info (Non-clickable) */}
                  <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <Avatar
                        size="md"
                        src={session.user?.image}
                        name={session.user?.name}
                        alt={session.user?.name || 'User'}
                        className="ring-2 ring-primary-200"
                      />
                      <div className="flex flex-col">
                        <p className="font-semibold text-gray-900 dark:text-white">{session.user?.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{session.user?.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <MenuItem>
                    <NextLink
                      href="/dashboard"
                      className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 data-[focus]:bg-gray-50 dark:data-[focus]:bg-gray-700/50 data-[focus]:text-gray-900 dark:data-[focus]:text-white transition-colors"
                    >
                      <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400 group-data-[focus]:text-primary-600" />
                      Dashboard
                    </NextLink>
                  </MenuItem>

                  <MenuItem>
                    <NextLink
                      href="/dashboard"
                      className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 data-[focus]:bg-gray-50 dark:data-[focus]:bg-gray-700/50 data-[focus]:text-gray-900 dark:data-[focus]:text-white transition-colors"
                    >
                      <Package className="w-5 h-5 text-gray-500 dark:text-gray-400 group-data-[focus]:text-primary-600" />
                      Order History
                    </NextLink>
                  </MenuItem>

                  <MenuItem>
                    <button
                      onClick={handleLogout}
                      className="group flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 data-[focus]:bg-red-50 dark:data-[focus]:bg-red-900/20 data-[focus]:text-red-700 dark:data-[focus]:text-red-300 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      Log Out
                    </button>
                  </MenuItem>
                </div>
              </MenuItems>
            </Menu>
          ) : (
            <Button 
              color="primary" 
              size="sm" 
              startContent={<User className="w-4 h-4" />}
              onPress={handleAuthNavigation}
              className="shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Login
            </Button>
          )}
        </NavbarItem>
      </NavbarContent>

      <NavbarContent className="lg:hidden basis-1 pl-4" justify="end">
        {/* Mobile Cart and Auth */}
        <div className="flex items-center gap-2">
          <Link href="/cart">
            <Button color="primary" size="sm" isIconOnly className="relative">
              <ShoppingCart className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="">
                  {cart.length}
                </span>
              )}
            </Button>
          </Link>
          
          {status === 'loading' ? (
            <div className="w-8 h-8 animate-pulse bg-gray-200 rounded-full"></div>
          ) : session ? (
            <Menu as="div" className="relative inline-block text-left">
              <div>
                <MenuButton className="inline-flex items-center p-1 hover:bg-default-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                  <Avatar
                    size="sm"
                    src={session.user?.image}
                    name={session.user?.name}
                    alt={session.user?.name || 'User'}
                    className="ring-2 ring-primary-100"
                  />
                </MenuButton>
              </div>

              <MenuItems
                transition
                className="absolute right-0 z-[9999] mt-3 w-72 origin-top-right rounded-xl bg-white dark:bg-gray-800 shadow-xl ring-1 ring-black/5 dark:ring-white/10 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
              >
                <div className="py-2">
                  {/* Profile Info (Non-clickable) */}
                  <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <Avatar
                        size="md"
                        src={session.user?.image}
                        name={session.user?.name}
                        alt={session.user?.name || 'User'}
                        className="ring-2 ring-primary-200"
                      />
                      <div className="flex flex-col">
                        <p className="font-semibold text-gray-900 dark:text-white">{session.user?.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{session.user?.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <MenuItem>
                    <NextLink
                      href="/dashboard"
                      className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 data-[focus]:bg-gray-50 dark:data-[focus]:bg-gray-700/50 data-[focus]:text-gray-900 dark:data-[focus]:text-white transition-colors"
                    >
                      <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400 group-data-[focus]:text-primary-600" />
                      Dashboard
                    </NextLink>
                  </MenuItem>

                  <MenuItem>
                    <NextLink
                      href="/dashboard?tab=orders"
                      className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 data-[focus]:bg-gray-50 dark:data-[focus]:bg-gray-700/50 data-[focus]:text-gray-900 dark:data-[focus]:text-white transition-colors"
                    >
                      <Package className="w-5 h-5 text-gray-500 dark:text-gray-400 group-data-[focus]:text-primary-600" />
                      Order History
                    </NextLink>
                  </MenuItem>

                  <MenuItem>
                    <button
                      onClick={handleLogout}
                      className="group flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 data-[focus]:bg-red-50 dark:data-[focus]:bg-red-900/20 data-[focus]:text-red-700 dark:data-[focus]:text-red-300 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      Log Out
                    </button>
                  </MenuItem>
                </div>
              </MenuItems>
            </Menu>
          ) : (
            <Button 
              color="primary" 
              size="sm" 
              isIconOnly
              onPress={handleAuthNavigation}
              className="shadow-lg"
            >
              <User className="w-4 h-4" />
            </Button>
          )}
        </div>
        
        <NavbarMenuToggle onClick={handleMenuToggle} />
      </NavbarContent>

      <NavbarMenu>
        <div className="mx-4 mt-2 flex flex-col gap-2">
          {siteConfig.navMenuItems.map((item, index) => (
            <NavbarMenuItem key={`${item.href}-${index}`}>
              <Link
                href={item.href}
                size="lg"
                color={
                  index === 2
                    ? "primary"
                    : index === siteConfig.navMenuItems.length - 1
                    ? "danger"
                    : "foreground"
                }
                onClick={handleCloseMenu}
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          ))}
          
          {/* Mobile Menu Authentication */}
          <div className="mt-4 pt-4 border-t border-divider">
            {session ? (
              <>
                <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <Avatar
                    size="md"
                    src={session.user?.image}
                    name={session.user?.name}
                    alt={session.user?.name || 'User'}
                    className="ring-2 ring-primary-100"
                  />
                  <div>
                    <p className="font-semibold">{session.user?.name}</p>
                    <p className="text-small text-default-500">{session.user?.email}</p>
                  </div>
                </div>
                <NavbarMenuItem>
                  <Link
                    href="/dashboard"
                    size="lg"
                    color="foreground"
                    onClick={handleCloseMenu}
                    className="flex items-center gap-2"
                  >
                    <Settings className="w-5 h-5" />
                    Dashboard
                  </Link>
                </NavbarMenuItem>
                <NavbarMenuItem>
                  <Link
                    href="/dashboard?tab=orders"
                    size="lg"
                    color="foreground"
                    onClick={handleCloseMenu}
                    className="flex items-center gap-2"
                  >
                    <Package className="w-5 h-5" />
                    Order History
                  </Link>
                </NavbarMenuItem>
                <NavbarMenuItem>
                  <Button
                    variant="light"
                    color="danger"
                    size="lg"
                    onClick={() => {
                      handleLogout();
                      handleCloseMenu();
                    }}
                    className="flex items-center gap-2 justify-start w-full"
                  >
                    <LogOut className="w-5 h-5" />
                    Log Out
                  </Button>
                </NavbarMenuItem>
              </>
            ) : (
              <NavbarMenuItem>
                <Button
                  color="primary"
                  size="lg"
                  onClick={() => {
                    handleAuthNavigation();
                    handleCloseMenu();
                  }}
                  className="flex items-center gap-2 justify-center w-full shadow-lg"
                >
                  <User className="w-5 h-5" />
                  Login
                </Button>
              </NavbarMenuItem>
            )}
          </div>
          
          <Link href="/cart" onClick={handleCloseMenu} className="flex items-center gap-2 mt-2 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
            <ShoppingCart className="w-5 h-5" />
            <span>Cart {cart.length > 0 && `(${cart.length})`}</span>
          </Link>
        </div>
      </NavbarMenu>
    </HeroUINavbar>
  );
};