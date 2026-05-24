  import { Badge } from "@/components/ui/badge"
  import { Button } from "@/components/ui/button"
  import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  import Image from "next/image"
  import { ShoppingCart, Heart, Star } from "lucide-react"
  import { useState } from "react"

 type Props = {
    name: string
    description: string
    image: string
    price: number
    stock?: number  // tambahkan ini
}

  export function CardProduct(prop: Props) {
      const [isWishlist, setIsWishlist] = useState(false)

      const formatRupiah = (amount: number) => {
          return new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
          }).format(amount)
      }

      return (
          <Card className="group relative mx-auto w-full max-w-sm overflow-hidden border-0 bg-gradient-to-br from-white to-gray-50 pt-0 shadow-lg transition-all duration-300 hover:shadow-xl dark:from-gray-800 dark:to-gray-900">
              
              {/* Image Container */}
              <div className="relative aspect-video w-full overflow-hidden">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <Image
                      src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/${prop.image}`}
                      height={100}
                      width={100}
                      alt="Product Image"
                      className="relative z-0 aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Wishlist Button */}
                  <button
                      onClick={() => setIsWishlist(!isWishlist)}
                      className="absolute right-2 top-2 z-20 rounded-full bg-white/90 p-1.5 backdrop-blur-sm transition-all hover:scale-110 dark:bg-gray-800/90"
                  >
                      <Heart 
                          size={16} 
                          className={`transition-colors ${isWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-400'}`}
                      />
                  </button>

                  {/* Discount Badge */}
                  <Badge className="absolute left-2 top-2 z-20 border-0 bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg">
                      HOT SALE!
                  </Badge>

                  {/* Stock Badge */}
                  {prop.stock === 0 && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                          <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                              Stok Habis
                          </span>
                      </div>
                  )}
              </div>

              <CardHeader className="relative z-10 -mt-6 rounded-t-2xl bg-white px-4 pb-2 pt-4 dark:bg-gray-800">
                  <CardAction className="mb-2">
                      <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                              {formatRupiah(prop.price)}
                          </Badge>
                          <div className="flex items-center gap-0.5">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <Star className="h-3 w-3 fill-gray-300 text-gray-300" />
                          </div>
                      </div>
                  </CardAction>
                  
                  <CardTitle className="line-clamp-1 text-lg font-bold text-gray-900 dark:text-white">
                      {prop.name}
                  </CardTitle>
                  
                  <CardDescription className="line-clamp-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {prop.description}
                  </CardDescription>
              </CardHeader>

              <CardFooter className="flex gap-2 bg-white px-4 pb-4 dark:bg-gray-800">
                  <Button className="flex-1 gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md transition-all hover:from-blue-700 hover:to-blue-800 hover:shadow-lg">
                      <ShoppingCart size={16} />
                      Beli Sekarang
                  </Button>
              </CardFooter>
          </Card>
      )
  }