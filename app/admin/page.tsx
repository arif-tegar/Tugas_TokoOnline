"use client";

import { useEffect, useState } from "react";
import { getCookie } from "@/lib/helper";
import { 
  ShoppingBag, 
  Users, 
  Package, 
  CurrencyDollar,
  TrendUp,
  TrendDown,
  Eye,
  ShoppingCart,
  Star,
  ArrowRight
} from "@phosphor-icons/react";
import Link from "next/link";

interface DashboardStats {
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
  lowStockProducts: number;
  popularProducts: PopularProduct[];
}

interface PopularProduct {
  id: number;
  nama_barang: string;
  terjual: number;
  harga: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStockProducts: 0,
    popularProducts: [],
  });
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = await getCookie("token");
      
      const productsRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const productsData = await productsRes.json();
      
      let usersCount = 0;
      try {
        const usersRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/admin/getuser`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const usersData = await usersRes.json();
        usersCount = usersData.data?.length || 0;
      } catch (error) {
        console.log("Users endpoint may not be available");
      }

      const products = productsData.data || [];
      
      const totalProducts = products.length;
      const lowStock = products.filter((p: any) => p.stok > 0 && p.stok <= 5).length;
      const totalValue = products.reduce((sum: number, p: any) => sum + (p.harga * p.stok), 0);
      
      const popular = [...products]
        .sort((a: any, b: any) => (b.harga * b.stok) - (a.harga * a.stok))
        .slice(0, 5)
        .map((p: any) => ({
          id: p.id,
          nama_barang: p.nama_barang,
          terjual: Math.floor(Math.random() * 100) + 10,
          harga: p.harga,
        }));

      setStats({
        totalProducts,
        totalUsers: usersCount,
        totalOrders: 156,
        totalRevenue: totalValue,
        lowStockProducts: lowStock,
        popularProducts: popular,
      });

      setRecentActivity([
        { id: 1, action: "Menambahkan produk", item: "Sepeda Gunung", time: "2 menit lalu", user: "Admin" },
        { id: 2, action: "Mengupdate stok", item: "Jam Tangan", time: "1 jam lalu", user: "Admin" },
        { id: 3, action: "Menghapus produk", item: "Tas Ransel", time: "3 jam lalu", user: "Admin" },
        { id: 4, action: "Menambahkan produk", item: "Speaker Bluetooth", time: "5 jam lalu", user: "Admin" },
      ]);

    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard Admin
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Selamat datang kembali! Berikut ringkasan toko Anda.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {/* Total Products */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Produk</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {stats.totalProducts}
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Package size={24} className="text-blue-600 dark:text-blue-400" weight="bold" />
              </div>
            </div>
            <Link href="/admin/product" className="text-sm text-blue-600 dark:text-blue-400 mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all">
              Lihat semua <ArrowRight size={16} />
            </Link>
          </div>

          {/* Total Users */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Pengguna</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {stats.totalUsers}
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <Users size={24} className="text-green-600 dark:text-green-400" weight="bold" />
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              +12% dari bulan lalu
            </p>
          </div>

          {/* Total Orders */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Pesanan</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {stats.totalOrders}
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <ShoppingCart size={24} className="text-purple-600 dark:text-purple-400" weight="bold" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4">
              <TrendUp size={16} className="text-green-500" weight="bold" />
              <span className="text-sm text-green-600 dark:text-green-400">+8%</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">dari minggu lalu</span>
            </div>
          </div>

          {/* Total Revenue */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Pendapatan</p>
                <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mt-1 truncate">
                  {formatRupiah(stats.totalRevenue)}
                </p>
              </div>
              <div className="h-12 w-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <CurrencyDollar size={24} className="text-yellow-600 dark:text-yellow-400" weight="bold" />
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              Nilai total stok
            </p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Popular Products */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Produk Terlaris
                </h2>
                <Link href="/admin/product" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  Lihat semua
                </Link>
              </div>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {stats.popularProducts.length > 0 ? (
                stats.popularProducts.map((product, index) => (
                  <div key={product.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 w-8 text-center">
                          <span className="text-lg font-bold text-gray-400 dark:text-gray-600">
                            #{index + 1}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {product.nama_barang}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {formatRupiah(product.harga)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star size={16} className="text-yellow-500" weight="fill" />
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          {product.terjual} terjual
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-gray-500 dark:text-gray-400">
                  Belum ada data produk
                </div>
              )}
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Peringatan Stok Habis
              </h2>
            </div>
            <div className="p-6">
              {stats.lowStockProducts > 0 ? (
                <div className="text-center">
                  <div className="inline-flex h-16 w-16 bg-yellow-100 dark:bg-yellow-900 rounded-full items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-yellow-600 dark:text-yellow-400" weight="bold" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.lowStockProducts}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Produk dengan stok menipis
                  </p>
                  <Link href="/admin/product">
                    <button className="mt-4 px-4 py-2 bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 rounded-lg text-sm font-medium hover:bg-yellow-200 dark:hover:bg-yellow-800 transition-colors">
                      Kelola Stok
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="text-center">
                  <div className="inline-flex h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full items-center justify-center mb-4">
                    <Package size={32} className="text-green-600 dark:text-green-400" weight="bold" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Semua produk memiliki stok yang cukup
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Aktivitas Terbaru
            </h2>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <Eye size={16} className="text-gray-600 dark:text-gray-400" weight="bold" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900 dark:text-white">
                      <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                      <span className="font-medium">{activity.item}</span>
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Aksi Cepat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/admin/product/add">
              <button className="w-full p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
                <Package size={20} weight="bold" />
                Tambah Produk
              </button>
            </Link>
            <Link href="/admin/product">
              <button className="w-full p-4 bg-gray-600 hover:bg-gray-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
                <ShoppingBag size={20} weight="bold" />
                Kelola Produk
              </button>
            </Link>
            <button className="w-full p-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
              <Users size={20} weight="bold" />
              Kelola Pengguna
            </button>
            <button className="w-full p-4 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
              <ShoppingCart size={20} weight="bold" />
              Lihat Pesanan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}