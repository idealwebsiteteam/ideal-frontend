'use client'

import React, { useEffect } from "react";
import { useMutation, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useApi } from "@/hooks/useApi";
import { authHeader } from "@/utils/authHeader";
import { notification } from 'antd';
import { useRouter } from 'next/navigation';

const AddToCartWrapper = ({ children }) => {
    const router = useRouter();
    const queryClient = new QueryClient();

    const openNotificationWithIcon = (type, message, duration) => {
        notification[type]({
            message: message,
            placement: 'top',
            duration
        });
    };

    const handleAddToCart = (data) => {
        const headers = authHeader({ 'contentType': "application/json" })
        return useApi('post', '/add-cart', headers, data)
    }

    // Add to cart mutation

    const AddCartMutation = useMutation({
        mutationFn: (data) => { return handleAddToCart(data) },
        onError: (error) => console.log(error, 'errro'),
        onSuccess: (data) => {
            openNotificationWithIcon('success', 'Product successfully add to cart', 1)
            localStorage?.removeItem('items')
            router.push(`/cart`)
            return
        }
    })

    useEffect(() => {
        const token = localStorage.getItem('token');
        const items = localStorage.getItem('items');

        if (token && items) {
            const parsedItems = JSON.parse(items);
            const flatternData = parsedItems?.map(item => {
                const { id, product_variant_id, quantity, price } = item
                return {
                    product_id: id,
                    amount: price,
                    quantity: quantity,
                    product_variant_id: product_variant_id
                }
            })
            AddCartMutation.mutate(flatternData);
        }
    }, []);

    return (
        children
    )
}

export default AddToCartWrapper;