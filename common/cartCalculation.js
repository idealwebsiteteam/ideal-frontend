
export const subTotalCal = (data) => {
    let totalAmount = 0;
    data?.map((item) => {
        totalAmount = totalAmount + Number(Number(item?.compare_price) * item?.quantity)
        return totalAmount
    })
    return totalAmount;
}

const shippingChargeCal = (data) => {
    let shippingAmount = 0;
    data?.map((item) => {
        shippingAmount = shippingAmount + Number(item?.shipping_charge)
        return shippingAmount
    })
    return shippingAmount;
}

const discountAmtCal = (data) => {
    let discountAmount = 0;
    data?.map((item) => {
        discountAmount = discountAmount + (Number(item?.compare_price) - item?.price)*item?.quantity
        return discountAmount
    })
    return discountAmount;
}

export function GrandTotal(data) {
    const subTotal = subTotalCal(data)
    const shippingChargeVal = shippingChargeCal(data)
    const discountAmtVal = discountAmtCal(data)
    const total = subTotal - discountAmtVal
    const obj = {
        "sub_total": subTotal,
        "shipping_charge_val": shippingChargeVal,
        "discount_amt_val": discountAmtVal,
        "total": total
    }
    return obj
}