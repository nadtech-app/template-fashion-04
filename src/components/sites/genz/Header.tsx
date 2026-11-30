import Link from "next/link";
import { Menu, Search, ShoppingBag } from "lucide-react";

const nav = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản phẩm", href: "/collections/all", children: [
    ["Tất cả sản phẩm", "/collections/all"], ["Sản phẩm nổi bật", "/san-pham-noi-bat"],
    ["Sản phẩm khuyến mãi", "/san-pham-khuyen-mai"], ["New drop", "/collections/new-drop"],
    ["Archive", "/collections/archive"], ["Outerwear", "/collections/outerwear"],
    ["Bottoms cargo", "/collections/bottoms-cargo"], ["Footwear", "/collections/footwear"],
    ["Phụ kiện tactical", "/collections/phu-kien-tactical"], ["Full kit", "/collections/full-kit"],
  ] },
  { label: "Về GENZ", href: "/gioi-thieu-1" },
  { label: "Cửa hàng", href: "/pages/he-thong-cua-hang" },
  { label: "Gallery", href: "/pages/gallery" },
  { label: "Journal", href: "/blogs/tin-hieu-tu-f1genz" },
  { label: "Hỗ trợ", href: "/pages/cau-hoi-thuong-gap", children: [
    ["Chọn size", "/pages/huong-dan-chon-size"], ["Hướng dẫn sử dụng", "/pages/huong-dan-su-dung"],
    ["FAQ", "/pages/cau-hoi-thuong-gap"], ["Bảo hành & chăm sóc", "/pages/bao-hanh-cham-soc"], ["Liên hệ", "/pages/lien-he"],
  ] },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#101014] text-white">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-5 px-4 md:px-8">
        <details className="group relative lg:hidden">
          <summary aria-label="Mở menu" className="list-none cursor-pointer"><Menu /></summary>
          <nav className="absolute left-[-16px] top-[44px] max-h-[80vh] w-[min(88vw,360px)] overflow-auto bg-[#101014] p-5 shadow-xl">
            {nav.map((item) => <div key={item.href} className="border-b border-white/10 py-3"><Link href={item.href}>{item.label}</Link>{item.children && <div className="mt-2 grid gap-2 pl-3 text-sm text-white/70">{item.children.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>}</div>)}
          </nav>
        </details>
        <Link href="/" aria-label="GENZ" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/shop_logo_image.webp" alt="GENZ" className="h-10 w-auto object-contain" />
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-5 text-[11px] font-semibold uppercase tracking-[.14em] lg:flex">
          {nav.map((item) => <div key={item.href} className="group relative py-7"><Link href={item.href} className="hover:text-[#c9ff3e]">{item.label}</Link>{item.children && <div className="invisible absolute left-0 top-full min-w-56 translate-y-2 bg-[#17171d] p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{item.children.map(([label, href]) => <Link className="block px-3 py-2 hover:text-[#c9ff3e]" key={href} href={href}>{label}</Link>)}</div>}</div>)}
        </nav>
        <div className="ml-auto flex items-center gap-4"><Link aria-label="Tìm kiếm" href="/collections/all"><Search size={19} /></Link><Link aria-label="Sản phẩm" href="/collections/all"><ShoppingBag size={19} /></Link><a className="hidden border border-[#c9ff3e] px-4 py-2 text-xs font-bold tracking-wider text-[#c9ff3e] sm:inline-block" href="tel:0859571638">0859.571.638</a></div>
      </div>
    </header>
  );
}
