import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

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
        <Reveal>
          <div className="section-heading mb-10">
            <h2>Shop By Categories</h2>
          </div>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {categories.map((c, i) => (
            <Reveal key={c.label} delay={i * 80}>
              <Link href={c.href} className="group flex flex-col items-center w-[104px] sm:w-[128px]">
                <span
                  className="block w-[104px] h-[104px] sm:w-[128px] sm:h-[128px] rounded-full p-2 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_16px_36px_rgba(31,34,102,0.20)]"
                  style={{ backgroundColor: c.disc }}
                >
                  <span className="relative block w-full h-full rounded-full overflow-hidden">
                    <Image src={c.image} alt={c.label} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="128px" loading="lazy" />
                  </span>
                </span>
                <span className="mt-3 text-sm sm:text-[15px] text-gray-700 group-hover:text-[#1F2266] group-hover:font-semibold text-center transition-all">
                  {c.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
