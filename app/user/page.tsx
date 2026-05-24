"use client";

import { useEffect, useState } from "react";
import { getCookie } from "@/lib/helper";
import { 
  ShoppingBag, 
  User, 
  Package, 
  Heart, 
  Clock,
  MapPin,
  CreditCard,
  ArrowRight,
  CheckCircle,
  XCircle,
  Truck
} from "@phosphor-icons/react";
import Link from "next/link";
import Image from "next/image";

interface UserProfile {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  memberSince: string;
}

interface Order {
  id: number;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  items: number;
  trackingNumber?: string;
}

interface WishlistItem {
  id: number;
  nama_barang: string;
  harga: number;
  image: string;
}

export default function UserDashboard() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    wishlistCount: 0,
    pendingOrders: 0,
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = await getCookie("token");
      
      // Fetch user profile (mock - sesuaikan dengan API Anda)
      // const userRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/user/profile`, {
      //   headers: { "Authorization": `Bearer ${token}` }
      // });
      // const userData = await userRes.json();
      
      // Mock user data - ganti dengan data real dari API
      const mockUser: UserProfile = {
        id: 1,
        name: "Ahmad Rizki",
        email: "ahmad@example.com",
        memberSince: "Januari 2025",
      };
      setUser(mockUser);

      // Mock orders data
      const mockOrders: Order[] = [
        {
          id: 1001,
          date: "2025-05-20",
          status: "delivered",
          total: 350000,
          items: 2,
          trackingNumber: "TRK-12345",
        },
        {
          id: 1002,
          date: "2025-05-15",
          status: "shipped",
          total: 850000,
          items: 1,
          trackingNumber: "TRK-12346",
        },
        {
          id: 1003,
          date: "2025-05-10",
          status: "processing",
          total: 175000,
          items: 3,
        },
        {
          id: 1004,
          date: "2025-05-05",
          status: "pending",
          total: 450000,
          items: 1,
        },
      ];
      setOrders(mockOrders);

      // Mock wishlist data
      const mockWishlist: WishlistItem[] = [
        {
          id: 1,
          nama_barang: "Sepeda Gunung Pro",
          harga: 3500000,
          image: "/products/bike.jpg",
        },
        {
          id: 2,
          nama_barang: "Jam Tangan Pintar",
          harga: 850000,
          image: "/products/watch.jpg",
        },
        {
          id: 3,
          nama_barang: "Speaker Bluetooth",
          harga: 375000,
          image: "/products/speaker.jpg",
        },
      ];
      setWishlist(mockWishlist);

      // Calculate stats
      const deliveredOrders = mockOrders.filter(o => o.status === "delivered");
      const totalSpent = deliveredOrders.reduce((sum, o) => sum + o.total, 0);
      const pendingOrders = mockOrders.filter(o => o.status === "pending" || o.status === "processing").length;

      setStats({
        totalOrders: mockOrders.length,
        totalSpent,
        wishlistCount: mockWishlist.length,
        pendingOrders,
      });

    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: Order["status"]) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300", icon: Clock, text: "Menunggu" },
      processing: { color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300", icon: Package, text: "Diproses" },
      shipped: { color: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300", icon: Truck, text: "Dikirim" },
      delivered: { color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300", icon: CheckCircle, text: "Selesai" },
      cancelled: { color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300", icon: XCircle, text: "Dibatalkan" },
    };
    const config = statusConfig[status];
    const Icon = config.icon;
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        <Icon size={12} weight="bold" />
        {config.text}
      </span>
    );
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
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Halo, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Selamat datang di dashboard akun Anda. Kelola pesanan dan preferensi Anda di sini.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {/* Total Orders */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Pesanan</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {stats.totalOrders}
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <ShoppingBag size={24} className="text-blue-600 dark:text-blue-400" weight="bold" />
              </div>
            </div>
            <Link href="#orders" className="text-sm text-blue-600 dark:text-blue-400 mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all">
              Lihat semua <ArrowRight size={16} />
            </Link>
          </div>

          {/* Total Spent */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Belanja</p>
                <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mt-1 truncate">
                  {formatRupiah(stats.totalSpent)}
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <CreditCard size={24} className="text-green-600 dark:text-green-400" weight="bold" />
              </div>
            </div>
          </div>

          {/* Wishlist */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Wishlist</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {stats.wishlistCount}
                </p>
              </div>
              <div className="h-12 w-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                <Heart size={24} className="text-red-600 dark:text-red-400" weight="bold" />
              </div>
            </div>
            <Link href="#wishlist" className="text-sm text-blue-600 dark:text-blue-400 mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all">
              Lihat semua <ArrowRight size={16} />
            </Link>
          </div>

          {/* Pending Orders */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Pesanan Diproses</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {stats.pendingOrders}
                </p>
              </div>
              <div className="h-12 w-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                <Clock size={24} className="text-orange-600 dark:text-orange-400" weight="bold" />
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Pesanan Terbaru
                </h2>
                <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  Lihat semua
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {orders.slice(0, 3).map((order) => (
                <div key={order.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Order #{order.id}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(order.date).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
                        {formatRupiah(order.total)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {getStatusBadge(order.status)}
                      <button className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
                        Detail
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Profile Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Profil Saya
              </h2>
            </div>
            <div className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-20 w-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                  <User size={40} className="text-white" weight="bold" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {user?.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {user?.email}
                </p>
                <div className="w-full mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Member sejak</span>
                    <span className="font-medium text-gray-900 dark:text-white">{user?.memberSince}</span>
                  </div>
                </div>
                <button className="mt-4 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  Edit Profil
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Wishlist Section */}
        <div id="wishlist" className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Wishlist Saya
              </h2>
              <Heart size={20} className="text-red-500" weight="fill" />
            </div>
          </div>
          <div className="p-6">
            {wishlist.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlist.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="h-16 w-16 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                      <Package size={24} className="text-gray-500" weight="bold" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {item.nama_barang}
                      </p>
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {formatRupiah(item.harga)}
                      </p>
                    </div>
                    <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs transition-colors">
                      Beli
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Heart size={48} className="text-gray-400 mx-auto mb-3" weight="regular" />
                <p className="text-gray-500 dark:text-gray-400">Wishlist masih kosong</p>
                <Link href="/products">
                  <button className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors">
                    Mulai Belanja
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Aksi Cepat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/products">
              <button className="w-full p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
                <ShoppingBag size={20} weight="bold" />
                Belanja Sekarang
              </button>
            </Link>
            <button className="w-full p-4 bg-gray-600 hover:bg-gray-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
              <MapPin size={20} weight="bold" />
              Alamat Saya
            </button>
            <button className="w-full p-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
              <Clock size={20} weight="bold" />
              Riwayat Pesanan
            </button>
            <button className="w-full p-4 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2">
              <Heart size={20} weight="bold" />
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}