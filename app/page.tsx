// app/page.tsx
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Data produk unggulan (contoh statis)
const featuredProducts = [
  {
    id: 1,
    name: "Sepeda Gunung Pro",
    description: "Ringan, kuat, cocok untuk medan berat.",
    price: 3500000,
    image: "/products/bike.jpg", 
  },
  {
    id: 2,
    name: "Jam Tangan Pintar",
    description: "Pantau kesehatan dan notifikasi ponsel.",
    price: 850000,
    image: "/products/watch.jpg",
  },
  {
    id: 3,
    name: "Tas Ransel Anti Air",
    description: "Kapasitas 20L, nyaman dipakai sehari-hari.",
    price: 450000,
    image: "/products/bag.jpg",
  },
  {
    id: 4,
    name: "Speaker Bluetooth",
    description: "Suara jernih, baterai tahan lama.",
    price: 375000,
    image: "/products/speaker.jpg",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-black/80">
        <div className="container mx-auto flex items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"></div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">TokoKita</span>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
              Beranda
            </Link>
            <Link href="#products" className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
              Produk
            </Link>
            <Link href="#about" className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
              Tentang
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-black">
        <div className="container mx-auto px-4 py-20 md:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
              Selamat Datang di TokoKita
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
              Belanja Kebutuhanmu
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Lebih Mudah & Cepat</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
              Temukan ribuan produk berkualitas dengan harga terbaik. Nikmati pengalaman belanja online yang aman, nyaman, dan terpercaya.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="#products">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Lihat Produk
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="lg" variant="outline">
                  Daftar Sekarang
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white dark:from-black" />
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Produk Unggulan
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              Koleksi terbaik pilihan kami untuk Anda
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
                  {/* Placeholder gambar - ganti dengan <Image> jika ada gambar real */}
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline">
                    Lihat Detail
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/admin/product">
              <Button variant="link" className="text-blue-600">
                Lihat Semua Produk →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Siap Berbelanja?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Daftar sekarang dan dapatkan diskon khusus untuk member baru.
          </p>
          <div className="mt-8">
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Daftar Gratis
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"></div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">TokoKita</span>
              </div>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Platform belanja online terpercaya sejak 2025.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Tautan Cepat</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Tentang Kami</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Kontak</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Kebijakan Privasi</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Belanja</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="/admin/product" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Semua Produk</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Promo</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Cara Order</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Ikuti Kami</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Instagram</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Facebook</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 dark:text-gray-400">Twitter</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-800">
            &copy; {new Date().getFullYear()} TokoKita. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}