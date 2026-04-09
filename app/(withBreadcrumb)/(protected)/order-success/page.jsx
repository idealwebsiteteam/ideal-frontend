import Image from "next/image"
import OrderSuccessCard from "./OrderSuccessCard"
import { seoMetaData } from '@/utils/seoMetaData'

export const metadata = seoMetaData.ordersuccess
function OrderSuccess() {
    return (
        <section className='orderSucess_section'>
            <div className='orderSuccess_conatiner'>
                <Image src="/images/CheckCircle.png" alt="CheckIcon" width={134} height={135} />
            </div>
            <div className='ordrSucessheader'>
                <h2>Your order is successfully placed</h2>
                <p>Thank you for your purchase! Your order has been successfully placed.</p>
            </div>

            <OrderSuccessCard />

        </section>
    )
}

export default OrderSuccess