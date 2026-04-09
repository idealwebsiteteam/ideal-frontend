'use client'
import { Button, Tooltip } from 'antd'
// always render as static component ssr false
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PlusOutlined, MinusOutlined, StockOutlined } from '@ant-design/icons';
import { mainCartData } from '@/redux/cartDataDeails/dynamicCartSlice';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import { useRouter } from 'next/navigation';
interface ProductActionProps {
  id: number,
  product_name: string,
  quantity: number,
  compare_price: string,
  price: string,
  stock_quantity: number,
  productImage: string,
  token: string,
  cartData: any[]
}

enum OpType {
  ADD = '1',
  SUBTRACT = '0',
}

const BuyCartAndQuote = (props: ProductActionProps) => {
  const router = useRouter()
  const dispatch = useDispatch();
  const [currentQuantity, setCurrentQuantity] = useState(props.quantity);
  const [isUpdateAllowedToCall, setIsUpdatedAllowedToCall] = useState<boolean>(false)

  const addToCart = () => {
    if (props.token) {

    } else {
      const remainingCartItems = props.cartData
      const newProduct = {
        id: props.id,
        product_name: props.product_name,
        quantity: 1,
        compare_price: props.compare_price,
        price: props.price,
        stock_quantity: props.stock_quantity,
        productImage: props.productImage
      }
      setCurrentQuantity(1)
      dispatch(mainCartData([...remainingCartItems, newProduct]));
      console.log("CartItems", [...remainingCartItems, newProduct])
      setIsUpdatedAllowedToCall(true)
    }
  }

  // effect for update the quantity 
  useEffect(() => {
    let tm: any;
    if (isUpdateAllowedToCall) {
      if (props.token) {

      } else {
        tm = setTimeout(() => {
          const item = props.cartData.find((item) => item?.id == props.id);
          const remainingItem = props.cartData.filter((item) => item?.id != props.id)
          const updatedObj = {
            ...item,
            quantity: currentQuantity
          }
          dispatch(mainCartData([...remainingItem, updatedObj]));
          console.log("updatedObj", [...remainingItem, updatedObj])
        }, 500);
      }
    }
    return () => {
      setIsUpdatedAllowedToCall(false)
      clearTimeout(tm)
    }
  }, [currentQuantity])

  const removeItemsFromCart = () => {

  }
  return (
    <div className='flex gap-4'>
      {props.quantity > 0
        ? <div className='flex gap-4'>
          <div className="action-buttons">
            <Tooltip title="Quantity">
              <Button size='large'>
                <MinusOutlined
                  onClick={() => {
                    setIsUpdatedAllowedToCall(true)
                    setCurrentQuantity((prev: number) => {
                      if (prev <= 1) {
                        removeItemsFromCart()
                        return prev
                      } else {
                        return prev - 1
                      }
                    })
                  }}
                />
                {currentQuantity}
                <PlusOutlined
                  onClick={() => {
                    setIsUpdatedAllowedToCall(true)
                    setCurrentQuantity((prev: number) => {
                      if (prev < props.stock_quantity) {
                        return prev + 1
                      } else {
                        OpenNotificationWithIcon('error', 'Only ' + props.stock_quantity + " units left for this product!", 2, "stock_error")
                        return prev
                      }
                    })
                  }}
                />
              </Button>
            </Tooltip>
          </div>
          <button
            onClick={() => router.push('/cart')}
            className="bg-[#b87333] text-white py-2 px-6 text-sm rounded-md hover:bg-[#a8672f] transition duration-300">
            Go To Cart
          </button>
        </div>
        : <button
          onClick={addToCart}
          className="bg-[#b87333] text-white py-2 px-6 text-sm rounded-md hover:bg-[#a8672f] transition duration-300">
          Add To Cart
        </button>
      }
      <button className="bg-[#b87333] text-white py-2 px-6 text-sm rounded-md hover:bg-[#a8672f] transition duration-300"
      // disabled={props?.stock_quantity > 0 ? false : true}
      // onClick={() => { handleBuyNowFun(item); sessionStorage.setItem('buyNow', 1) }}
      >
        BUY NOW
      </button>
    </div>
  )
}

export default BuyCartAndQuote