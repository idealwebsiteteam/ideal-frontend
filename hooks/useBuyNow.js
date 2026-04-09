import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon";
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { useSearchParams } from 'next/navigation'

export const useBuyNow = () => {
    const router = useRouter();
    const { token } = useSelector(state => state.auth);

    const searchParams = useSearchParams()


    // Buy now api
    const handleBuyNow = (data) => {
        const headers = authHeader({ 'contentType': "application/json" })
        return useApi('post', '/buy-now', headers, data)
    }

    const buyNowMutation = useMutation({
        mutationFn: (data) => handleBuyNow(data),
        onSuccess: () => {
            const params = new URLSearchParams(searchParams);
            params.set('buy', 'buy_now');
            router.push(`/checkout?${params.toString()}`);
        }
    })

    const AddBuyNow = (item, quantity=1) => {
        if (token) {
            const buyNowData = {
                product_id: item?.id,
                quantity: quantity,
                product_coupon: ''
            }
            if (item?.stock_quantity > 0) {
                buyNowMutation.mutate([buyNowData])
            } else {
                OpenNotificationWithIcon('error', 'Product is out of stock', 2, "stock_error");
            }
        } else {
            OpenNotificationWithIcon('error', 'Please login to continue your purchase', 2);
            // router.push('/checkout')
        }
    }

    return { AddBuyNow };
};
