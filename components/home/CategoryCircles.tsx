import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    label: "Daily Planner",
    href: "/shop?category=Daily%20Planner",
    image: "/images/products/autumn-daily-planner-original.jpg",
    disc: "#FFF3C4",
  },
  {
    label: "Notes",
    href: "/shop?category=Notes",
    image: "/images/products/cozy-whimsical-notes-mockup.jpg",
    disc: "#E9E4F5",
  },
  {
    label: "Stickers",
    href: "/shop?category=Stickers",
    image: "/images/products/cozy-autumn-stickers-sheet.jpg",
    disc: "#DFF2E3",
  },
  {
    label: "Coloring Pages",
    href: "/shop?category=Coloring%20pages",
    image: "/images/products/fairytale-coloring-pages-mockup.jpg",
    disc: "#DCEEF7",
  },
  {
    label: "Paintings",
    href: "/shop?category=Painting",
    image: "/images/products/powerful-krishna-black-painting-print.jpg",
    disc: "#FDE8E9",
  },
  {
    label: "All Products",
    href: "/shop",
    image: "/images/theme/whimsy-bunny.jpg",
    disc: "#FFF3C4",
  },
];

export default function CategoryCircles() {
  return (
    <section className="py-14 sm:py-16 bg-white">
      <div className="container">
        <div className="section-heading mb-10">
          <h2>Shop By Categories</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {categories.map((c) => (
            <Link key={c.label} href={c.href} className="group flex flex-col items-center w-[104px] sm:w-[128px]">
              <span
                className="block w-[104px] h-[104px] sm:w-[128px] sm:h-[128px] rounded-full p-2 transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: c.disc }}
              >
                <span className="relative block w-full h-full rounded-full overflow-hidden">
                  <Image src={c.image} alt={c.label} fill className="object-cover" sizes="128px" loading="lazy" />
                </span>
              </span>
              <span className="mt-3 text-sm sm:text-[15px] text-gray-700 group-hover:text-[#1F2266] text-center transition-colors">
                {c.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
