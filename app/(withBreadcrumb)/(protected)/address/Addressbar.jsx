"use client"
import React, { useEffect, useState } from 'react'
import Comp from '@/components/drawerComponent/Comp'
import DeleteModal from '@/components/drawerComponent/DeleteModal'
import { useQuery, useMutation } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { Radio, Tabs } from 'antd';
import { useDispatch } from 'react-redux';
import { updateRadioValue } from '@/redux/cartDataDeails/dynamicCartSlice';

function AddressBar() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [delId, setDelId] = useState();
    const [editItem, setEditItem] = useState({});
    const [radVal, setRadVal] = useState()
    const dispatch = useDispatch()
    const OpenNotificationWithIcon = (type, message, duration) => {
        notification[type]({
            message: message,
            placement: 'top',
            duration
        })
    }

    const [url, setUrl] = useState('')

    useEffect(() => {
        setUrl(window.location.href)
    }, [])

    const lastPart = url.split('/').pop();

    const openDrawer = (item) => {
        console.log(item, "item is here")
        setDrawerOpen(true);
        setEditItem(item)
    };

    const closeDrawer = () => {
        setDrawerOpen(false);
        setEditItem({})
    };


    const removeAddressCall = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('delete', '/delete-user-address', headers, data)
    }

    // Mutation using useMutation
    const removeAddressMutation = useMutation({
        mutationFn: (data) => removeAddressCall(data),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message, 2),
        onSuccess: (data, variables, context) => {
            setIsModalOpen(false);
            setUpdateAddressState(Date.now().toString())
            OpenNotificationWithIcon('success', 'Address removed', 2)
        }
    })
    const handleOk = () => {
        const formData = new URLSearchParams()
        formData.append('id', delId)
        removeAddressMutation.mutate(formData)
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleUserAddress = () => {
        const headers = authHeader()
        return useApi('get', '/user-address', headers, null, '')
    }

    const [updateAddressState, setUpdateAddressState] = useState('')

    const { data: addressData, isSuccess } = useQuery({
        queryKey: ['userAddress', updateAddressState],
        queryFn: () => handleUserAddress(),
    })

    const handleRadioChange = (e) => {
        setRadVal(e?.target?.value)

        // localStorage.setItem('radioValue', e?.target?.value)
        dispatch(updateRadioValue(e?.target?.value))
    }

    useEffect(() => {
        if (addressData?.hasOwnProperty('data')) {
            const filterdefault = addressData?.data?.find((item) => {
                if (item?.is_default === 1) return item?.id
            })
            setRadVal(filterdefault?.id)
            dispatch(updateRadioValue(filterdefault?.id))
            // localStorage.setItem('radioValue', filterdefault?.id || '')
        }
    }, [isSuccess])

    const showModal = (id) => {
        setDelId(id)
        setIsModalOpen(true);
    };

    console.log("addressData", addressData)

    return (
        <section className='p-4 lg:p-8'>
            <div className='flex flex-col md:flex-row gap-5 justify-between'>
                <h2 className='text-2xl font-bold'>Saved Addresses</h2>
                <button className='p-2 border border-1 border-gray-600 rounded-xl hover:bg-[#9C6644] hover:text-white' onClick={openDrawer}> + Add a new Address </button>
            </div>



            <AddressComponent
                addressData={addressData}
                handleRadioChange={(e) => handleRadioChange(e)}
                lastPart={lastPart}
                openDrawer={(val) => openDrawer(val)}
                radVal={radVal}
                showModal={(val) => showModal(val)}
                // key={item?.id}
            />
            <Comp open={drawerOpen} onClose={closeDrawer} editItem={editItem} setEditItem={setEditItem} setUpdateAddressState={setUpdateAddressState} />
            <DeleteModal open={isModalOpen} handleOk={handleOk} handleCancel={handleCancel} />

        </section>
    )
}

export default AddressBar




const AddressComponent = ({ addressData, lastPart, handleRadioChange, radVal, openDrawer, showModal }) => {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
            {addressData?.data?.map((item, index) => (
                <React.Fragment key={index}>
                    <div className='border border-1 border-gray-600 rounded-lg mt-5 bg-[#FFF8F1] shadow-lg p-2'>

                        {/* Tabs inside each card */}
                        <Tabs defaultActiveKey="shipping">
                            {/* Shipping Address Tab */}
                            <Tabs.TabPane tab="Shipping Address" key="shipping">
                                <div className='flex flex-col gap-4 p-4'>
                                    <div className='flex justify-between'>
                                        <h2 className='font-xl font-semibold'>{item?.name}</h2>
                                        <h3>{lastPart === "address" ? (item?.is_default === 1 || addressData?.data?.length === 1) ? 'Default Address' : '' : ''}</h3>
                                        {lastPart !== 'address' &&
                                            <Radio.Group onChange={(e) => handleRadioChange(e)} value={addressData?.data?.length === 1 ? item?.id : radVal}>
                                                <Radio value={item?.id} />
                                            </Radio.Group>
                                        }
                                    </div>
                                    <div className='flex gap-3'>
                                        <p className='text-gray-500 font-bold '>Address Type:</p>
                                        <p className='uppercase'>{item?.title}</p>
                                    </div>
                                    <div className='flex gap-3'>
                                        <p className='text-gray-500 font-bold'>Address:</p>
                                        <p>{`${item?.address}, ${item?.city?.city_name}, ${item?.state?.state_name}, ${item?.country?.country_name}`}</p>
                                    </div>
                                    <div className='flex gap-3'>
                                        <p className='text-gray-500 font-bold'>Pincode:</p>
                                        <p>{item?.zip_code}</p>
                                    </div>
                                    {item?.land_mark && (
                                        <div className='flex gap-3'>
                                            <p className='text-gray-500 font-bold'>Landmark:</p>
                                            <p>{item?.land_mark}</p>
                                        </div>
                                    )}
                                    <div className='flex gap-3'>
                                        <p className='text-gray-500 font-bold'>Mobile Number:</p>
                                        <p>{item?.mobile_number}</p>
                                    </div>
                                </div>
                            </Tabs.TabPane>

                            {/* Billing Address Tab (Only if available) */}
                            {item.is_billing_address === 1 && (
                                <Tabs.TabPane tab="Billing Address" key="billing">
                                    <div className='flex flex-col gap-4 p-4'>
                                        <h2 className='font-xl font-semibold'>{item?.billing_name || item?.name}</h2>
                                        {/* <div className='flex gap-3'>
                                            <p className='text-gray-500 font-bold'>Address Type:</p>
                                            <p className='uppercase'>{item?.title}</p>
                                        </div> */}
                                        <div className='flex gap-3'>
                                            <p className='text-gray-500 font-bold'>Address:</p>
                                            <p>{`${item?.billing_address}, ${item?.billing_city?.city_name}, ${item?.billing_state?.state_name}, ${item?.billing_country?.country_name}`}</p>
                                        </div>
                                        <div className='flex gap-3'>
                                            <p className='text-gray-500 font-bold'>Pincode:</p>
                                            <p>{item?.billing_pincode}</p>
                                        </div>
                                        {/* {item?.land_mark && (
                                            <div className='flex gap-3'>
                                                <p className='text-gray-500 font-bold'>Landmark:</p>
                                                <p>{item?.land_mark}</p>
                                            </div>
                                        )} */}
                                        <div className='flex gap-3'>
                                            <p className='text-gray-500 font-bold'>Mobile Number:</p>
                                            <p>{item?.billing_phone}</p>
                                        </div>
                                        
                                    </div>
                                </Tabs.TabPane>
                            )}
                        </Tabs>

                        {/* Action Buttons */}
                        <div className='flex justify-center gap-4 border-t border-1 border-gray-500 p-4'>
                            <button className='border border-gray-500 px-4 py-2 rounded-lg hover:bg-[#9C6644] hover:text-white' onClick={() => openDrawer(item)}>Edit</button>
                            {lastPart === "address" && item?.is_default !== 1 && <button className='border border-gray-500 px-4 py-2 rounded-lg hover:bg-[#9C6644] hover:text-white' onClick={() => showModal(item?.id)}>Remove</button>}
                        </div>

                    </div>
                </React.Fragment>
            ))}
        </div>
    );
};
