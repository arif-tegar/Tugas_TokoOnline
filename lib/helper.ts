"use server"

import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"

export async function setCookie(label:string, value:string) {
 (await cookies()).set(label, value, {httpOnly: true, secure: true, maxAge: 60 * 60 * 24 * 7})
}

export async function getCookie(label:string){
    return (await cookies()).get(label)?.value
}

export async function removeCookie(label:string){
    (await cookies()).delete(label)
}

export async function parseResponseMessage(msg: string | {[key:string]: string | undefined}) {
    return typeof msg === "string" ? msg : Object.values(msg).join(", ")
}

// ========== TAMBAHKAN FUNGSI DELETE PRODUCT DI BAWAH INI ==========

export async function deleteProduct(productId: number) {
    try {
        const token = await getCookie("token")
        
        if (!token) {
            return {
                success: false,
                message: "Token tidak ditemukan. Silakan login kembali."
            }
        }

        // Coba endpoint DELETE
        const deleteUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/deletebarang/${productId}`
        
        const response = await fetch(deleteUrl, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        })

        // Jika endpoint DELETE tidak ditemukan (404), coba soft delete dengan update stok
        if (response.status === 404) {
            return await softDeleteProduct(productId, token)
        }

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            return {
                success: false,
                message: errorData.message || `Gagal menghapus produk (HTTP ${response.status})`
            }
        }

        const result = await response.json()
        
        // Revalidate halaman product untuk refresh data
        revalidatePath("/admin/product")
        
        return {
            success: true,
            message: result.message || "Produk berhasil dihapus"
        }
        
    } catch (error) {
        console.error("Delete product error:", error)
        return {
            success: false,
            message: "Terjadi kesalahan saat menghapus produk"
        }
    }
}

// Soft delete - update stok menjadi 0 (menonaktifkan produk)
async function softDeleteProduct(productId: number, token: string) {
    try {
        // Ambil data produk terlebih dahulu
        const getUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`
        const getResponse = await fetch(getUrl, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        })

        if (!getResponse.ok) {
            return {
                success: false,
                message: "Gagal mengambil data produk"
            }
        }

        const data = await getResponse.json()
        const product = data.data?.find((p: any) => p.id === productId)

        if (!product) {
            return {
                success: false,
                message: "Produk tidak ditemukan"
            }
        }

        // Update produk dengan stok = 0 (soft delete)
        const updateUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/updatebarang`
        const updateResponse = await fetch(updateUrl, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id: productId,
                nama_barang: product.nama_barang,
                deskripsi: product.deskripsi,
                stok: 0, // Set stok menjadi 0
                harga: product.harga,
                image: product.image,
            }),
        })

        if (!updateResponse.ok) {
            return {
                success: false,
                message: "Gagal menonaktifkan produk"
            }
        }

        // Revalidate halaman product untuk refresh data
        revalidatePath("/admin/product")

        return {
            success: true,
            message: "Produk berhasil dinonaktifkan"
        }

    } catch (error) {
        console.error("Soft delete error:", error)
        return {
            success: false,
            message: "Terjadi kesalahan saat menonaktifkan produk"
        }
    }
}

// Fungsi tambahan: Mendapatkan semua produk
export async function getAllProducts() {
    try {
        const token = await getCookie("token")
        
        if (!token) {
            return {
                success: false,
                message: "Token tidak ditemukan",
                data: []
            }
        }

        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        })

        if (!response.ok) {
            return {
                success: false,
                message: `Gagal mengambil data (HTTP ${response.status})`,
                data: []
            }
        }

        const result = await response.json()
        
        // Filter produk yang aktif (stok > 0)
        const activeProducts = result.data?.filter((product: any) => product.stok > 0) || []
        
        return {
            success: true,
            message: result.message || "Berhasil mengambil data",
            data: activeProducts
        }
        
    } catch (error) {
        console.error("Get products error:", error)
        return {
            success: false,
            message: "Terjadi kesalahan saat mengambil data",
            data: []
        }
    }
}