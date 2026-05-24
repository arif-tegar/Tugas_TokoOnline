// components/delete-button.tsx
"use client";

import { Trash } from "@phosphor-icons/react";

interface DeleteButtonProps {
    productId: number;
    productName: string;
    onDelete: (id: number) => void;
}

export function DeleteButton({ productId, productName, onDelete }: DeleteButtonProps) {
    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        console.log("Tombol delete diklik!", productId);
        
        const confirmed = confirm(`Apakah Anda yakin ingin menghapus produk "${productName}"?`);
        if (confirmed) {
            onDelete(productId);
        }
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
        >
            <Trash size={12} weight="bold" />
            Hapus
        </button>
    );
}