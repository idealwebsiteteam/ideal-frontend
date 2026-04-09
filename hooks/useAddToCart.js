import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon";
import { mainCartData } from '@/redux/cartDataDeails/dynamicCartSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { useEffect } from 'react';

export const useAddToCart = () => {
    const dispatch = useDispatch();
    const { token } = useSelector(state => state.auth);
    const queryClient = useQueryClient()

    const handleAddToCart = (data) => {
        const headers = authHeader({ 'contentType': "application/json" });
        return useApi('post', '/add-cart', headers, data);
    };

    const fetchCartData = () => {
        const headers = authHeader()
        return useApi('get', '/cart', headers)
    }

    const { data: cartData, isLoading: cartLoading, status: cartStatus } = useQuery({
        queryKey: ['cartData'],
        queryFn: token && fetchCartData,
    })

    useEffect(() => {
        if (cartStatus === 'success') {
            // console.log("cartData?.data", cartData?.data)
            dispatch(mainCartData(cartData?.data))
        }
    }, [cartData, cartStatus])



    const AddCartMutation = useMutation({
        mutationFn: (data) => handleAddToCart(data),
        onError: (error) => console.log(error, 'error'),
        onSuccess: (data) => {
            OpenNotificationWithIcon('success', 'Product successfully added to cart', 1, "remove_cart");
            localStorage?.removeItem('items');
            queryClient.invalidateQueries(['cartData'])
        }
    });

    const AddToCart = (item, baseUrl, quantity, from) => {

        // console.log(item, "item is here")
        // console.log(baseUrl, "baseUrl is here")
        // console.log(quantity, "quantity is here")

        if (item?.stock_quantity < quantity) {
            OpenNotificationWithIcon('error', 'Product is out of stock', 2, "stock_error");
        } else {
            const cartFormData = {
                "product_id": item?.id,
                "quantity": quantity,
                "coupon_code": ''
            };

            if (!token) {
                let items = JSON.parse(localStorage.getItem('items')) || [];
                const existingItemIndex = items.findIndex((itm) => itm?.id === item?.id);

                console.log("un auth user login data", item)

                if (existingItemIndex !== -1) {
                    items[existingItemIndex].quantity += 1;
                } else {
                    const newItem = {
                        "id": item?.id,
                        "product_name": item?.product_name,
                        "product_slug": item?.product_slug,
                        "quantity": 1,
                        "price": item?.price,
                        "compare_price": item?.compare_price,
                        "discount": item?.discount,
                        "shipping_charge": item?.shipping_charge,
                        "stock_quantity": item?.stock_quantity,
                        "file_name": `${baseUrl}${from == "detail" ? item?.productsingleimg1[0]?.product_img :  item?.productsingleimg[0]?.product_img}`
                    };
                    items.push(newItem);
                }
                localStorage.setItem('items', JSON.stringify(items));
                dispatch(mainCartData(items));
                // router.push('/cart');
                return;
            } else {
                if (item?.stock_quantity > 0) {
                    AddCartMutation.mutate([cartFormData]);
                } else {
                    OpenNotificationWithIcon('error', 'Product is out of stock', 2, "stock_error");
                }
            }
        }

    };

    return { AddToCart };
};
