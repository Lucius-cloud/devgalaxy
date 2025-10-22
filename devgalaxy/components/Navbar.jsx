import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className="bg-galaxyDark text-white px-6 py-4 flex items-center justify-between shadow">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <Image
          src="/logo.svg"
          alt="DevGalaxy"
          width={32}
          height={32}
          priority
        />
        <span className="font-bold text-xl">DevGalaxy</span>
      </div>

      {/* Links */}
      <div className="flex space-x-8 font-semibold">
        <Link
          href="/"
          className={`${
            router.pathname === "/"
              ? "text-galaxyGreen"
              : "hover:text-galaxyGreen"
          } transition`}
        >
          Home
        </Link>
        <Link
          href="/projects"
          className={`${
            router.pathname === "/projects"
              ? "text-galaxyGreen"
              : "hover:text-galaxyGreen"
          } transition`}
        >
          Projects
        </Link>
        <Link
          href="/blogs"
          className={`${
            router.pathname === "/blogs"
              ? "text-galaxyGreen"
              : "hover:text-galaxyGreen"
          } transition`}
        >
          Blogs
        </Link>
      </div>
    </nav>
  );
}
