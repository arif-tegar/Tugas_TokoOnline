"use client";

import { CardProduct } from "@/components/card-product";
import { getCookie } from "@/lib/helper";
import { DeleteButton } from "@/components/delete-button";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Package, ShoppingBag, TrendUp, Plus } from "@phosphor-icons/react";

export interface Product {
    id: number;
    nama_barang: string;
    deskripsi: string;
    stok: number;
    harga: number;
    image: string;
}

export default function ProductPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const loadProducts = async () => {
        try {
            const token = await getCookie("token");
            const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`;
            
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            
            const responseData = await response.json();
            
            if (response.ok && responseData?.data) {
                const deletedIds = JSON.parse(localStorage.getItem('deleted_products') || '[]');
                const activeProducts = responseData.data.filter(
                    (product: Product) => product.stok > 0 && !deletedIds.includes(product.id)
                );
                setProducts(activeProducts);
            }
        } catch (error) {
            console.log("Error loading products:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (productId: number) => {
        const deletedIds = JSON.parse(localStorage.getItem('deleted_products') || '[]');
        
        if (!deletedIds.includes(productId)) {
            deletedIds.push(productId);
            localStorage.setItem('deleted_products', JSON.stringify(deletedIds));
        }
        
        setProducts(products.filter(product => product.id !== productId));
        alert("Produk berhasil dihapus dari tampilan");
    };

    useEffect(() => {
        loadProducts();
    }, []);

    // Hitung statistik
    const totalProducts = products.length;
    const totalStock = products.reduce((sum, product) => sum + product.stok, 0);
    const totalValue = products.reduce((sum, product) => sum + (product.harga * product.stok), 0);
    const lowStockProducts = products.filter(p => p.stok <= 5).length;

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
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Memuat produk...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="w-full p-4 md:p-6 lg:p-8">
                
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                                Manajemen Produk
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400 mt-1">
                                Kelola semua produk toko Anda di sini
                            </p>
                        </div>
                        <Link href="/admin/product/add">
                            <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl">
                                <Plus size={20} weight="bold" />
                                Tambah Produk Baru
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Produk</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalProducts}</p>
                            </div>
                            <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                                <Package size={20} className="text-blue-600 dark:text-blue-400" weight="bold" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Stok</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalStock}</p>
                            </div>
                            <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                                <ShoppingBag size={20} className="text-green-600 dark:text-green-400" weight="bold" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Nilai</p>
                                <p className="text-lg font-bold text-gray-900 dark:text-white truncate">{formatRupiah(totalValue)}</p>
                            </div>
                            <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                                <TrendUp size={20} className="text-purple-600 dark:text-purple-400" weight="bold" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Stok Menipis</p>
                                <p className={`text-2xl font-bold ${lowStockProducts > 0 ? 'text-orange-600 dark:text-orange-400' : 'text-gray-900 dark:text-white'}`}>
                                    {lowStockProducts}
                                </p>
                            </div>
                            <div className="h-10 w-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                                <Package size={20} className="text-orange-600 dark:text-orange-400" weight="bold" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Products Section Title */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            Semua Produk
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Menampilkan {totalProducts} produk
                        </p>
                    </div>
                </div>

                {/* Products Grid */}
                {products.length === 0 ? (
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-200 dark:border-gray-700">
                        <div className="w-20 h-20 mx-auto bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                            <Package size={32} className="text-gray-400" weight="bold" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            Belum Ada Produk
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                            Mulai dengan menambahkan produk pertama Anda
                        </p>
                        <Link href="/admin/product/add">
                            <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-medium transition-all">
                                <Plus size={20} weight="bold" />
                                Tambah Produk Pertama
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {products.map((product) => (
                            <div key={`product-${product.id}`} className="relative group">
                                <CardProduct
                                    name={product.nama_barang}
                                    description={product.deskripsi}
                                    image={product.image}
                                    price={product.harga}
                                    stock={product.stok}
                                />
                                {/* Action Buttons */}
                                <div 
                                    className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                    style={{ zIndex: 9999 }}
                                >
                                    <Link href={`/admin/product/edit/${product.id}`}>
                                        <button 
                                            className="h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center shadow-lg transition-all cursor-pointer"
                                            type="button"
                                        >
                                            <Pencil size={14} weight="bold" className="text-white" />
                                        </button>
                                    </Link>
                                    <DeleteButton 
                                        productId={product.id} 
                                        productName={product.nama_barang}
                                        onDelete={handleDelete}
                                    />
                                </div>
                                {/* Low Stock Warning */}
                                {product.stok <= 5 && product.stok > 0 && (
                                    <div className="absolute bottom-2 left-2 right-2">
                                        <div className="bg-orange-500 text-white text-xs rounded-lg px-2 py-1 text-center">
                                            ⚠️ Stok tersisa {product.stok}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Footer Info */}
                {products.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                            Menampilkan {totalProducts} dari {totalProducts} produk
                            {lowStockProducts > 0 && ` • ${lowStockProducts} produk dengan stok menipis`}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}