import React, { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon";
import { useRouter } from 'next/navigation';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { useDispatch, useSelector } from 'react-redux';
import { mainCartData } from '../redux/cartDataDeails/dynamicCartSlice'

export const useUpdateCart = () => {
    const router = useRouter();
    const { token } = useSelector(state => state.auth);
    const dispatch = useDispatch()
    const queryClient = useQueryClient()

    // Function to call the API
    const fetchCartData = () => {
        const headers = authHeader()
        return useApi('get', '/cart', headers)
    }

    // fetch cart list data
    const { data: cartData, status: cartStatus } = useQuery({
        queryKey: ['cartData'],
        queryFn: token && fetchCartData,
        onSuccess: (data, variables, context) => {
            if (!data?.data) {
                router.push(`/`);
            }
        },
    })

    useEffect(() => {
        if (cartStatus == "success") {
            dispatch(mainCartData(cartData?.data))
        }
    }, [cartStatus, cartData])


    // Function to update cart Api

    const handleUpdateCartApi = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/update-cart', headers, data)
    }

    // update cart

    const updateCartMutation = useMutation({
        mutationFn: (data) => handleUpdateCartApi(data),
        onError: (error) => console.log(error, 'errro'),
        onSuccess: (data) => {
            if (data?.status === '1') {
                OpenNotificationWithIcon('success', data?.message, 2, "update_cart")
                queryClient.invalidateQueries(['productDetailData'])
                return
            } else {
                OpenNotificationWithIcon('error', data?.message, 2, "update_cart")
                queryClient.invalidateQueries(['productDetailData'])
                return
            }
        }
    })

    const updateCartItems = (item, val, from) => {
        console.log(item, "item in update cart")
        let items = JSON.parse(localStorage.getItem('items')) || [];
        const existingItemIndex = items.findIndex((itm) => itm?.id === item?.id);

        if (!token) {
            if (existingItemIndex !== -1) {
                if (val === 'plus') {
                    if (item.stock_quantity > items[existingItemIndex].quantity) {
                        items[existingItemIndex].quantity += 1
                    } else {
                        OpenNotificationWithIcon('error', "Item is out of stock", 2, "update_cart")
                    }
                }
                if (val === "minus") {
                    if (items[existingItemIndex].quantity !== 1) {
                        items[existingItemIndex].quantity -= 1
                    }
                }
                // val === 'plus' ? items[existingItemIndex].quantity += 1 : (items[existingItemIndex].quantity !== 1) && (items[existingItemIndex].quantity -= 1);
                localStorage.setItem('items', JSON.stringify(items));
                dispatch(mainCartData([...items]))
            }
        } else {
            if (from == 'detail') {
                const final_quantity = item?.stock_quantity - (item?.cart1[0]?.quantity ? item?.cart1[0]?.quantity : 0)
                if (val == "plus" ? final_quantity > 0 : item?.cart1[0]?.quantity && item?.cart1[0]?.quantity > 1) {
                    const formData = new URLSearchParams();
                    formData.append('product_id', item?.id);
                    formData.append('quantity', val === 'plus' ? item?.cart1?.length > 0 ? (item?.cart1[0]?.quantity + 1) : 1 : item?.cart1[0]?.quantity == 1 ? '' : (item?.cart1[0]?.quantity - 1));
                    updateCartMutation.mutate(formData);
                } else {
                    val == "plus" && OpenNotificationWithIcon('error', "Product is Out of Stock", 2, "update_cart")
                }
            } else {
                const final_quantity = item?.stock_quantity - (item?.cart[0]?.quantity ? item?.cart[0]?.quantity : 0)
                if (val == "plus" ? final_quantity > 0 : item?.cart[0]?.quantity && item?.cart[0]?.quantity > 1) {
                    const formData = new URLSearchParams();
                    formData.append('product_id', item?.id);
                    formData.append('quantity', val === 'plus' ? item?.cart?.length > 0 ? (item?.cart[0]?.quantity + 1) : 1 : item?.cart[0]?.quantity == 1 ? '' : (item?.cart[0]?.quantity - 1));
                    updateCartMutation.mutate(formData);
                } else {
                    val == "plus" && OpenNotificationWithIcon('error', "Product is Out of Stock", 2, "update_cart")
                }
            }

        }
    };

    return { updateCartItems };
};
