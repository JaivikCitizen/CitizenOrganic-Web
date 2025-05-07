"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Category = {
  _id: string;
  name: string;
  subcategories?: { _id: string; name: string }[];
};

export default function Ribbion() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategories(data);
      } catch {
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  const handleDropdown = (id: string) => {
    if (openDropdown === id) {
      setOpenDropdown(null);
      console.log("Dropdown closed for:", id);
    } else {
      setOpenDropdown(id);
      console.log("Dropdown opened for:", id);
    }
  };

  return (
    <nav className="w-full bg-gradient-to-r from-green-700 to-green-300 py-2 px-2 shadow overflow-x-auto">
      <div className="flex flex-nowrap gap-2 md:gap-4">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="relative"
            onMouseEnter={() => {
              if (!isMobile && cat.subcategories?.length) {
                setOpenDropdown(cat._id);
                console.log("Dropdown opened for:", cat._id);
              }
            }}
            onMouseLeave={() => {
              if (!isMobile && cat.subcategories?.length) {
                setOpenDropdown(null);
                console.log("Dropdown closed for:", cat._id);
              }
            }}
          >
            <button
              type="button"
              className="flex items-center text-white font-semibold px-3 py-2 rounded hover:bg-green-700 transition whitespace-nowrap"
              onClick={() => {
                if (isMobile && cat.subcategories?.length) {
                  handleDropdown(cat._id);
                } else {
                  router.push(`/Products?category=${encodeURIComponent(cat.name)}`);
                  setOpenDropdown(null);
                }
              }}
            >
              <span>{cat.name}</span>
              {cat.subcategories && cat.subcategories.length > 0 && (
                <span className="ml-2">&#9662;</span>
              )}
            </button>
            {cat.subcategories && cat.subcategories.length > 0 && openDropdown === cat._id && (
              <div
                className={`
                  absolute left-0 mt-2 bg-white rounded shadow-lg min-w-[180px] z-30 border border-green-400
                  ${isMobile ? "static mt-1 shadow-none rounded-none" : ""}
                `}
              >
                {cat.subcategories.map((sub) => (
                  <button
                    key={sub._id}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-100"
                    onClick={() => {
                      router.push(
                        `/Products?category=${encodeURIComponent(cat.name)}&subcategory=${encodeURIComponent(sub.name)}`
                      );
                      setOpenDropdown(null);
                      console.log("Dropdown closed for:", cat._id);
                    }}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}