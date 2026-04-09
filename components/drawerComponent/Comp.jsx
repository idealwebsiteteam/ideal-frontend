import React, { useEffect, useState } from 'react'
import { Drawer, Form, Input, Button, Select, Checkbox, Radio } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { useImmer } from 'use-immer';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';

const initial = {
    name: '',
    pincode: '',
    country_id: '',
    state_id: '',
    city_id: '',
    mobile_number: '',
    land_mark: '',
    address: '',
    is_default: true,
    is_billing_address: 0,
    title: '',
    billing_name: '',
    billing_phone: '',
    billing_country_id: '',
    billing_state_id: '',
    billing_city_id: '',
    billing_address: '',
    billing_pincode: '',
}
export default function Comp({ open, onClose, setUpdateAddressState, editItem }) {
    const [addAddress, setAddAddress] = useImmer(initial)
    const [btnDis, setBtnDis] = useState(false)
    const [addressForm] = Form.useForm()

    // const handleFormChange = (name, value) => {
    //     setAddAddress((draft) => {
    //         draft[name] = value; // Directly modifying the draft
    //     });
    //     // setAddAddress({ ...addAddress, [name]: value })
    // }

    const handleFormChange = (name, value) => {
        setAddAddress((draft) => {
            draft[name] = value;

            // Reset city_id when state_id changes
            if (name === 'state_id') {
                draft.city_id = null;
            }
        });

        addressForm.setFieldsValue({ [name]: value });

        // Reset city field in the form when state changes
        if (name === 'state_id') {
            addressForm.setFieldsValue({ city_id: undefined });
        }
    };


    // const handleCountryChange = (name, value) => {
    //     if (name === 'country_id') {
    //         handleFormChange('country_id', value);

    //         // Clear errors for city and pincode
    //         addressForm.setFields([
    //             { name: 'state_id', errors: [] },
    //             { name: 'city_id', errors: [] },
    //             { name: 'pincode', errors: [] },
    //         ]);
    //     } else {
    //         handleFormChange('billing_country_id', value);

    //         // Clear errors for city and pincode
    //         addressForm.setFields([
    //             { name: 'billing_state_id', errors: [] },
    //             { name: 'billing_city_id', errors: [] },
    //             { name: 'billing_pincode', errors: [] },
    //         ]);
    //     }

    // }

    // const handleFormChange = (name, value) => {
    //     setAddAddress((draft) => {
    //         draft[name] = value;

    //     });
    //     // setAddAddress({ ...addAddress, [name]: value })
    // }

    const handleCountryChange = (name, value) => {
        if (name === 'country_id') {
            handleFormChange('country_id', value);
            handleFormChange('state_id', '');  // Reset state selection
            handleFormChange('city_id', '');   // Reset city selection
            handleFormChange('pincode', '');     // Reset pincode

            // Set validation errors for required fields
            addressForm.setFields([
                { name: 'state_id', errors: ['State is required'] },
                { name: 'city_id', errors: ['City is required'] },
                { name: 'pincode', errors: [] },  // No validation error for pincode
            ]);
        } else {
            handleFormChange('billing_country_id', value);
            handleFormChange('billing_state_id', null);
            handleFormChange('billing_city_id', null);
            handleFormChange('billing_pincode', '');

            addressForm.setFields([
                { name: 'billing_state_id', errors: ['State is required'] },
                { name: 'billing_city_id', errors: ['City is required'] },
                { name: 'billing_pincode', errors: [] },
            ]);
        }
    };

    //handle input space
    const handleKeyDown = (e) => {
        const { selectionStart, value } = e.target;

        // Prevent space at the start
        if (e.key === ' ' && selectionStart === 0) {
            e.preventDefault();
            return;
        }

        // Prevent multiple consecutive spaces
        if (e.key === ' ' && value[selectionStart - 1] === ' ') {
            e.preventDefault();
        }
    };

    // country Api

    // const countryApi = () => useApi('get', '/country-list', 'header');

    // const { data: countryData } = useQuery({
    //     queryKey: ['country'],
    //     queryFn: countryApi
    // })

    // state api

    const fetchState = (countryId) => {
        const formData = new URLSearchParams()
        formData.append('country_id', countryId)
        return useApi('post', '/state-list-by-country', {}, formData);
    }

    const { data: stateData } = useQuery({
        queryKey: ['stateData'],
        queryFn: () => fetchState(1),
        // retry: false,
        // enabled: !!addAddress?.country_id
    })

    const { data: billingState } = useQuery({
        queryKey: ['billingState'],
        queryFn: () => fetchState(1),
        // retry: false,
        // enabled: !!addAddress?.billing_country_id
    })


    // city Api 
    const fetchCity = (stateId) => {
        const formData = new URLSearchParams()
        formData.append('state_id', stateId)
        return useApi('post', '/city-list-by-state', {}, formData);
    }

    const { data: cityData } = useQuery({
        queryKey: ['cityData', addAddress?.state_id],
        queryFn: () => fetchCity(addAddress?.state_id),
        retry: false,
        enabled: !!addAddress?.state_id
    })

    const { data: billingCity } = useQuery({
        queryKey: ['billingCity', addAddress?.billing_state_id],
        queryFn: () => fetchCity(addAddress?.billing_state_id),
        retry: false,
        enabled: !!addAddress?.billing_state_id
    })

    // add address

    const header = authHeader({ 'contentType': "application/x-www-form-urlencoded" })

    // Function to call the API
    const postAddress = (data) => useApi('post', '/add-user-address', header, data)
    const editAddress = (data) => useApi('put', '/edit-user-address', header, data)

    // Mutation using useMutation
    const mutation = useMutation({
        mutationFn: (formData) => editItem?.hasOwnProperty('id') ? editAddress(formData) : postAddress(formData),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message, 2),
        onSuccess: (data) => {
            onClose()
            addressForm.resetFields();
            setAddAddress(initial)
            setUpdateAddressState(Date.now().toString())
            setBtnDis(false)
            OpenNotificationWithIcon('success', data?.message, 2);
        },
    })

    const handleClose = () => {
        addressForm.resetFields();
        setAddAddress(initial)
        onClose()
    }

    // const handleFormSubmit = (value) => {
    //     setBtnDis(true)
    //     const formData = new URLSearchParams()
    //     editItem?.hasOwnProperty('id') && formData.append('id', editItem?.id)
    //     formData.append('name', value?.name)
    //     formData.append('mobile_number', value?.mobile_number)
    //     formData.append('country_id', 1)
    //     formData.append('state_id', value?.state_id)
    //     formData.append('city_id', value?.city_id)
    //     formData.append('pincode', value?.pincode)
    //     formData.append('address', value?.address)
    //     formData.append('land_mark', value?.land_mark || '')
    //     formData.append('title', value?.title)
    //     formData.append('is_default', addAddress?.is_default ? 1 : 0)
    //     formData.append('is_billing_address', addAddress?.is_billing_address)
    //     if (addAddress?.is_billing_address === 1) {
    //         formData.append('billing_name', value?.billing_name)
    //         formData.append('billing_phone', value?.billing_phone)
    //         formData.append('billing_country_id', 1)
    //         formData.append('billing_state_id', value?.billing_state_id)
    //         formData.append('billing_city_id', value?.billing_city_id)
    //         formData.append('billing_address', value?.billing_address)
    //         formData.append('billing_pincode', value?.billing_pincode)
    //     }
    //     mutation.mutate(formData)
    // }

    const handleFormSubmit = (value) => {
        setBtnDis(true);
        const formData = new URLSearchParams();

        const trimValue = (val) => (typeof val === "string" ? val.trim() : val);

        editItem?.hasOwnProperty("id") && formData.append("id", editItem?.id);
        formData.append("name", trimValue(value?.name));
        formData.append("mobile_number", trimValue(value?.mobile_number));
        formData.append("country_id", 1);
        formData.append("state_id", trimValue(value?.state_id));
        formData.append("city_id", trimValue(value?.city_id));
        formData.append("pincode", trimValue(value?.pincode));
        formData.append("address", trimValue(value?.address));
        formData.append("land_mark", trimValue(value?.land_mark) || "");
        formData.append("title", trimValue(value?.title));
        formData.append("is_default", addAddress?.is_default ? 1 : 0);
        formData.append("is_billing_address", addAddress?.is_billing_address);

        if (addAddress?.is_billing_address === 1) {
            formData.append("billing_name", trimValue(value?.billing_name));
            formData.append("billing_phone", trimValue(value?.billing_phone));
            formData.append("billing_country_id", 1);
            formData.append("billing_state_id", trimValue(value?.billing_state_id));
            formData.append("billing_city_id", trimValue(value?.billing_city_id));
            formData.append("billing_address", trimValue(value?.billing_address));
            formData.append("billing_pincode", trimValue(value?.billing_pincode));
        }

        mutation.mutate(formData);
    };


    // const handleKeyUp = (e, name) => {
    //     switch (name) {
    //         case 'pincode':
    //         case 'billing_pincode':
    //             if (isNaN(Number(e?.key))) {
    //                 e.preventDefault()
    //             }

    //             if (e?.target?.value?.length === 0 && e?.key === '0') {
    //                 e.preventDefault(); // Prevent starting with 0
    //             }

    //             if (addAddress?.country_id === 1) {
    //                 if (e?.target?.value?.length >= 6) {
    //                     e.preventDefault()
    //                 }
    //             }

    //             break;

    //         case 'mobile_number':
    //         case 'billing_phone':
    //             if (isNaN(Number(e?.key))) {
    //                 e.preventDefault()
    //             }

    //             if (e?.target?.value?.length === 0 && e?.key === '0') {
    //                 e.preventDefault(); // Prevent starting with 0
    //             }

    //             if (e?.target?.value?.length >= 10) {
    //                 e.preventDefault()
    //             }
    //             break;
    //         default:
    //             return

    //     }
    // }

    const handleKeyUp = (e, name) => {
        switch (name) {
            case 'pincode':
                if (isNaN(Number(e?.key))) {
                    e.preventDefault()
                }

                if (e?.target?.value?.length === 0 && e?.key === '0') {
                    e.preventDefault(); // Prevent starting with 0
                }

                if (addAddress?.country_id === 1) {
                    if (e?.target?.value?.length >= 6) {
                        e.preventDefault()
                    }
                }

                break;

            case 'billing_pincode':
                if (isNaN(Number(e?.key))) {
                    e.preventDefault()
                }

                if (e?.target?.value?.length === 0 && e?.key === '0') {
                    e.preventDefault(); // Prevent starting with 0
                }

                if (addAddress?.billing_country_id === 1) {
                    if (e?.target?.value?.length >= 6) {
                        e.preventDefault()
                    }
                }

                break;

            case 'mobile_number':
                if (isNaN(Number(e?.key))) {
                    e.preventDefault()
                }

                if (e?.target?.value?.length === 0 && e?.key === '0') {
                    e.preventDefault(); // Prevent starting with 0
                }

                if (addAddress?.country_id === 1) {
                    if (e?.target?.value?.length >= 10) {
                        e.preventDefault()
                    }
                }
                break;

            case 'billing_phone':
                if (isNaN(Number(e?.key))) {
                    e.preventDefault()
                }

                if (e?.target?.value?.length === 0 && e?.key === '0') {
                    e.preventDefault(); // Prevent starting with 0
                }

                if (addAddress?.billing_country_id === 1) {
                    if (e?.target?.value?.length >= 10) {
                        e.preventDefault()
                    }
                }

                break;
            default:
                return

        }
    }


    const validatePhoneNumber = (_, value) => {
        const phoneNumberPattern = /^[1-9][0-9]{9}$/; // Ensures 10 digits and does not start with 0
        if (!value) {
            return Promise.reject("");
        } else if (!phoneNumberPattern.test(value)) {
            return Promise.reject("Mobile number must be 10 digits and cannot start with 0!");
        } else {
            return Promise.resolve();
        }

    }

    const handleMobileKeyDown = (e) => {

        if (e.key === 'Tab') {
            return;
        }
        
        const key = e.key;
        const inputValue = e.target.value;

        // Allow numeric keys (1-9 for first digit), backspace, delete, and arrow keys
        if (!/^[0-9]$/.test(key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight'].includes(key)) {
            e.preventDefault();
        }

        // Prevent first digit from being 0
        if (inputValue.length === 0 && key === '0') {
            e.preventDefault();
        }
    };

    useEffect(() => {
        if (editItem?.hasOwnProperty('id')) {
            const { name = '', zip_code = '', country = {}, state = {}, city = {}, mobile_number = '', land_mark = '', address = '', is_default = false, is_billing_address,
                title = '', billing_name = '', billing_phone = '', billing_country = {}, billing_state = {}, billing_city = {}, billing_address = '', billing_pincode = '' } = editItem || {}

            addressForm.setFieldsValue({
                name,
                mobile_number,
                land_mark: land_mark || '',
                address,
                pincode: zip_code,
                country_id: "India" || '',
                state_id: state?.id || '',
                city_id: city?.id || '',
                is_default: is_default === 1 ? true : false,
                is_billing_address,
                title,
                billing_name,
                billing_phone,
                billing_country_id: "India" || '',
                billing_state_id: billing_state?.id || '',
                billing_city_id: billing_city?.id || '',
                billing_address,
                billing_pincode,
            })


            // setAddAddress(({ ...editItem, is_default: editItem?.is_default === 1 ? true : false, country_id: editItem?.country?.id, state_id: editItem?.state?.id, city_id: editItem?.city?.id }) || initial);
            setAddAddress((draft) => {
                Object.assign(draft, {
                    ...editItem,
                    country_id: editItem.country?.id || '',
                    state_id: editItem.state?.id || '',
                    city_id: editItem.city?.id || '',
                    is_default: editItem.is_default === 1,

                })
            })
        }
        //  else {
        //     setAddAddress((prev) => ({
        //         ...prev,
        //         country_id: countryData?.data?.find(c => c.country_name === 'India')?.id
        //     }))
        // }

    }, [editItem])

    return (
        <Drawer title={editItem?.hasOwnProperty('id') ? "Edit address" : "Add address"} onClose={() => { onClose(); addressForm.resetFields(); setAddAddress(initial) }} open={open} width={600}>
            <div className='flex flex-col gap-5'>
                <Form
                    name="basic"
                    autoComplete="off"
                    form={addressForm}
                    onFinish={handleFormSubmit}
                >
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[
                            {
                                required: true,
                                message: 'Please input your Name!',
                            },
                        ]}
                    >
                        <Input placeholder="Enter Name" value={addAddress?.name} onChange={(e) => handleFormChange('name', e?.target?.value)} onKeyDown={handleKeyDown} />
                    </Form.Item>

                    <div className='grid grid-cols-2'>
                        <Form.Item
                            label="Country"
                            name="country_id"
                        // rules={[
                        //     {
                        //         required: true,
                        //         message: 'Please enter country name!',
                        //     },
                        // ]}
                        >

                            <Input placeholder="India" value={"India"} disabled={true} />

                            {/* <Select
                                allowClear
                                showSearch
                                placeholder="Select Country"
                                value={addAddress?.country_id ?? indiaId}
                                filterOption={(input, option) =>
                                    option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0
                                }
                                onKeyDown={handleKeyDown}
                                onChange={(e) => handleCountryChange('country_id', e)}
                                // onChange={(e) => handleFormChange('country_id', e)}
                                options={countryData?.data
                                    ?.sort((a, b) => a.country_name.localeCompare(b.country_name))
                                    ?.map((item, index) => {
                                        return {
                                            value: item?.id,
                                            label: item?.country_name
                                        }
                                    })}
                            // value={addAddress?.country_id}
                            /> */}
                        </Form.Item>

                        <Form.Item shouldUpdate={(prev, curr) => prev.country_id !== curr.country_id}>
                            {({ getFieldValue }) => {
                                const isCountry1 = getFieldValue('country_id') === 1;
                                return (
                                    <Form.Item
                                        label="State"
                                        name="state_id"
                                        // rules={[
                                        //     {
                                        //         required: true,
                                        //         message: 'Please enter your state!',
                                        //     },
                                        // ]}

                                        rules={[
                                            {
                                                required: true,
                                                message: 'Please enter your state!',
                                            },
                                        ]}
                                    >
                                        <Select
                                            showSearch
                                            allowClear
                                            placeholder="Select State"
                                            onChange={(e) => handleFormChange('state_id', e)}
                                            value={addAddress?.state_id}
                                            options={stateData?.data
                                                ?.sort((a, b) => a.state_name.localeCompare(b.state_name))
                                                ?.map((item, index) => {
                                                    return {
                                                        value: item?.id,
                                                        label: item?.state_name
                                                    }
                                                })}
                                            filterOption={(input, option) =>
                                                option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0
                                            }

                                            onKeyDown={handleKeyDown}

                                        />
                                    </Form.Item>
                                )
                            }}
                        </Form.Item>


                    </div>

                    <Form.Item shouldUpdate={(prev, curr) => prev.country_id !== curr.country_id}>
                        {({ getFieldValue }) => {
                            const isCountry1 = getFieldValue('country_id') === 1;

                            return (
                                <div className='grid grid-cols-2'>
                                    <Form.Item
                                        label="City"
                                        name="city_id"
                                        // rules={[
                                        //     {
                                        //         required: true,
                                        //         message: 'Please enter city name!',
                                        //     },
                                        // ]}
                                        rules={[
                                            {
                                                required: true,
                                                message: 'Please enter city name!',
                                            },
                                        ]}
                                    >
                                        <Select
                                            showSearch
                                            allowClear
                                            placeholder="Select City"
                                            onChange={(e) => handleFormChange('city_id', e)}
                                            value={addAddress?.city_id}
                                            options={cityData?.data
                                                ?.sort((a, b) => a.city_name.localeCompare(b.city_name))
                                                ?.map((item, index) => {
                                                    return {
                                                        value: item?.id,
                                                        label: item?.city_name
                                                    }
                                                })}
                                            filterOption={(input, option) =>
                                                option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0
                                            }

                                            onKeyDown={handleKeyDown}
                                        />
                                    </Form.Item>
                                    {/* <Form.Item
                                        label="Pincode"
                                        name="pincode"
                                        rules={[
                                            {
                                                required: true,
                                                message: 'Please enter your pincode!',
                                            },
                                        ]}
                                    >
                                        <Input maxLength={6} minLength={6} placeholder="Enter your pincode" value={addAddress?.zip_code} onChange={(e) => handleFormChange('pincode', e?.target?.value)} onKeyDown={handleMobileKeyDown} onKeyPress={(e) => handleKeyUp(e, 'pincode')} />
                                    </Form.Item> */}
                                    <Form.Item
                                        label="Pincode"
                                        name="pincode"
                                        rules={[
                                            {
                                                required: true,
                                                message: 'Please enter your pincode!',
                                            },
                                            {
                                                pattern: /^[1-9][0-9]{5}$/, // Ensures exactly 6 digits & no leading 0
                                                message: 'Pincode must be exactly 6 digits and cannot start with 0!',
                                            },
                                        ]}
                                    >
                                        <Input
                                            // type="text"
                                            maxLength={6} // Restrict to 6 characters
                                            placeholder="Enter your pincode"
                                            value={addAddress?.zip_code}
                                            onChange={(e) => {
                                                let value = e.target.value.replace(/\s+/g, ''); // Remove spaces
                                                if (/^[1-9][0-9]{0,5}$/.test(value)) { // Ensure it starts from 1-9 and max 6 digits
                                                    handleFormChange('pincode', value);
                                                }
                                            }}
                                            inputMode="numeric"
                                            onKeyDown={(e) => {
                                                if (e.key === ' ' || (e.key === '0' && e.target.value.length === 0)) {
                                                    e.preventDefault(); // Prevent spaces & leading zero
                                                }
                                            }}
                                            onKeyPress={(e) => handleKeyUp(e, 'pincode')}
                                        />
                                    </Form.Item>


                                </div>

                            );
                        }}
                    </Form.Item>

                    <Form.Item
                        label="Mobile Number"
                        name="mobile_number"
                        rules={[
                            {
                                required: true,
                                message: 'Please input your mobile number!',
                            },
                            {
                                validator: validatePhoneNumber
                            }
                        ]}
                    >
                        <Input inputMode="numeric" placeholder="Enter mobile number" maxLength={10} value={addAddress?.address} onChange={(e) => handleFormChange('mobile_number', e?.target?.value)} onKeyDown={handleMobileKeyDown} onKeyPress={(e) => handleKeyUp(e, 'mobile_number')} />
                    </Form.Item>
                    <Form.Item
                        label="Address"
                        name="address"
                        rules={[
                            {
                                required: true,
                                message: 'Please enter your address!',
                            },
                        ]}
                    >
                        <TextArea placeholder="Enter your address" value={addAddress?.address} onChange={(e) => handleFormChange('address', e?.target?.value)} onKeyDown={handleKeyDown} />
                    </Form.Item>

                    <Form.Item
                        label="Landmark"
                        name="land_mark"
                    // rules={[
                    //     {
                    //         required: false,
                    //         message: 'Please enter your address!',
                    //     },
                    // ]}
                    >
                        <Input placeholder="Landmark" value={addAddress?.land_mark} onChange={(e) => handleFormChange('land_mark', e?.target?.value)} onKeyDown={handleKeyDown} />
                    </Form.Item>

                    <div className='border-t border-gray-500 py-10'>
                        <Form.Item
                            label="Types of Address"
                            name="title"
                            initialValue="home"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please select type of address'
                                },
                            ]}
                        >
                            <div className='flex gap-3'>

                                <Radio.Group onChange={(e) => handleFormChange('title', e?.target?.value)} value={addAddress?.title || "home"}>
                                    <Radio value={'home'}>Home</Radio>
                                    <Radio value={'office'}>Office</Radio>
                                    <Radio value={'other'}>Other</Radio>
                                </Radio.Group>
                                {/* <input type="radio" id="home" name="location" value="home" />
                                <label for="home">Home</label>

                                <input type="radio" id="office" name="location" value="office" />
                                <label for="office">Office</label>

                                <input type="radio" id="other" name="location" value="other" />
                                <label for="other">Other</label> */}
                            </div>

                        </Form.Item>
                        <Form.Item>

                            <Checkbox name='is_default' disabled={editItem?.is_default === 1} checked={addAddress?.is_default} value={addAddress?.is_default} onChange={(e) => handleFormChange('is_default', e?.target?.checked)}>Set as default shipping address</Checkbox>
                        </Form.Item>

                    </div>

                    <div className='border-t border-gray-500 py-6'>
                        <h2 className='text-[18px] font-bold '>Billing Address</h2>
                        <div className='border border-1 border-[#cfcfcf] p-5 rounded-xl '>
                            <Radio.Group onChange={(e) => handleFormChange('is_billing_address', e?.target?.value)} value={addAddress?.is_billing_address}>
                                <div className=' border-1 border-b border-[#ccc] pb-10 mt-3'>
                                    <Radio value={0}>Same as shipping address</Radio>
                                </div>
                                <div className='pb-10 mt-3'>
                                    <Radio value={1}>Use a different billing address</Radio>
                                </div>
                            </Radio.Group>

                            {/* Billing Address */}

                            {
                                addAddress?.is_billing_address === 1 ?

                                    <div>
                                        <Form.Item
                                            label="Name"
                                            name="billing_name"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Please input your Name!',
                                                },
                                            ]}
                                        >
                                            <Input placeholder="Enter Name" value={addAddress?.billing_name} onChange={(e) => handleFormChange('billing_name', e?.target?.value)} onKeyDown={handleKeyDown} />
                                        </Form.Item>

                                        <div className='grid grid-cols-2'>
                                            <Form.Item
                                                label="Country"
                                                name="billing_country_id"
                                            >
                                                <Input placeholder="India" value={addAddress?.country_id == 1 && "India"} disabled={true} />

                                                {/* <Select
                                                    showSearch
                                                    allowClear
                                                    placeholder="Select Country"
                                                    onChange={(e) => handleCountryChange('billing_country_id', e)}
                                                    onChange={(e) => handleFormChange('billing_country_id', e)}
                                                    value={addAddress?.billing_country_id}
                                                    options={countryData?.data
                                                        ?.sort((a, b) => a.country_name.localeCompare(b.country_name))
                                                        ?.map((item, index) => {
                                                            return {
                                                                value: item?.id,
                                                                label: item?.country_name
                                                            }
                                                        })}
                                                    filterOption={(input, option) =>
                                                        option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0
                                                    }
                                                    onKeyDown={handleKeyDown}

                                                > */}
                                                {/* {
                                                        countryData?.data?.map((item, index) => {
                                                            return (
                                                                <Option key={index} value={item?.id}>{item?.country_name}</Option>
                                                            )
                                                        })
                                                    } */}
                                                {/* </Select> */}
                                            </Form.Item>
                                            <Form.Item shouldUpdate={(prev, curr) => prev.billing_country_id !== curr.billing_country_id}>
                                                {
                                                    ({ getFieldValue }) => {
                                                        const isBillingCountry = getFieldValue('billing_country_id') === 1;

                                                        return (
                                                            <Form.Item
                                                                label="State"
                                                                name="billing_state_id"
                                                                rules={[
                                                                    {
                                                                        required: true,
                                                                        message: 'Please enter your state!',
                                                                    },
                                                                ]}
                                                            >
                                                                <Select
                                                                    showSearch
                                                                    allowClear
                                                                    placeholder="Select State"
                                                                    onChange={(e) => handleFormChange('billing_state_id', e)}
                                                                    value={addAddress?.billing_state_id}
                                                                    options={billingState?.data
                                                                        ?.sort((a, b) => a.state_name.localeCompare(b.state_name))
                                                                        ?.map((item, index) => {
                                                                            return {
                                                                                value: item?.id,
                                                                                label: item?.state_name
                                                                            }
                                                                        })}
                                                                    filterOption={(input, option) =>
                                                                        option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0
                                                                    }

                                                                    onKeyDown={handleKeyDown}

                                                                />
                                                            </Form.Item>
                                                        )
                                                    }
                                                }

                                            </Form.Item>



                                        </div>

                                        <Form.Item shouldUpdate={(prev, curr) => prev.billing_country_id !== curr.billing_country_id}>
                                            {
                                                ({ getFieldValue }) => {
                                                    const isBillingCountry = getFieldValue('billing_country_id') === 1;

                                                    return (
                                                        <div className='grid grid-cols-2'>
                                                            <Form.Item
                                                                label="City"
                                                                name="billing_city_id"
                                                                rules={[
                                                                    {
                                                                        required: true,
                                                                        message: 'Please enter city name!',
                                                                    },
                                                                ]}
                                                            >
                                                                <Select
                                                                    showSearch
                                                                    allowClear
                                                                    placeholder="Select City"
                                                                    onChange={(e) => handleFormChange('billing_city_id', e)}
                                                                    value={addAddress?.billing_city_id}
                                                                    options={billingCity?.data
                                                                        ?.sort((a, b) => a.city_name.localeCompare(b.city_name))
                                                                        ?.map((item, index) => {
                                                                            return {
                                                                                value: item?.id,
                                                                                label: item?.city_name
                                                                            }
                                                                        })}
                                                                    filterOption={(input, option) =>
                                                                        option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0
                                                                    }
                                                                    onKeyDown={handleKeyDown}
                                                                />
                                                            </Form.Item>
                                                            {/* <Form.Item
                                                                label="Pincode"
                                                                name="billing_pincode"
                                                                rules={[
                                                                    {
                                                                        required: true,
                                                                        message: 'Please enter your pincode!',
                                                                    },

                                                                ]}
                                                            >
                                                                <Input maxLength={6} minLength={6} placeholder="Enter your pincode" value={addAddress?.billing_pincode} onChange={(e) => handleFormChange('billing_pincode', e?.target?.value)} onKeyDown={handleMobileKeyDown} onKeyPress={(e) => handleKeyUp(e, 'billing_pincode')} />
                                                            </Form.Item> */}

                                                            <Form.Item
                                                                label="Pincode"
                                                                name="billing_pincode"
                                                                rules={[
                                                                    {
                                                                        required: true,
                                                                        message: 'Please enter your pincode!',
                                                                    },
                                                                    {
                                                                        pattern: /^[1-9][0-9]{5}$/, // Ensures exactly 6 digits & no leading 0
                                                                        message: 'Pincode must be exactly 6 digits and cannot start with 0!',
                                                                    },
                                                                ]}
                                                            >
                                                                <Input
                                                                    // type="text"
                                                                    inputMode="numeric"
                                                                    maxLength={6} // Restrict to 6 characters
                                                                    placeholder="Enter your pincode"
                                                                    value={addAddress?.billing_pincode}
                                                                    onChange={(e) => {
                                                                        let value = e.target.value.replace(/\s+/g, ''); // Remove spaces
                                                                        if (/^[1-9][0-9]{0,5}$/.test(value)) { // Ensure it starts from 1-9 and max 6 digits
                                                                            handleFormChange('billing_pincode', value);
                                                                        }
                                                                    }}
                                                                    onKeyDown={(e) => {
                                                                        if (e.key === ' ' || (e.key === '0' && e.target.value.length === 0)) {
                                                                            e.preventDefault(); // Prevent spaces & leading zero
                                                                        }
                                                                    }}
                                                                    onKeyPress={(e) => handleKeyUp(e, 'billing_pincode')}
                                                                />
                                                            </Form.Item>

                                                        </div>
                                                    )
                                                }
                                            }
                                        </Form.Item>


                                        <Form.Item
                                            label="Mobile Number"
                                            name="billing_phone"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Please input your Mobile Number!',
                                                },
                                                {
                                                    validator: validatePhoneNumber
                                                }
                                            ]}
                                        >
                                            <Input inputMode="numeric" placeholder="Enter mobile number" maxLength={10} value={addAddress?.billing_phone} onChange={(e) => handleFormChange('billing_phone', e?.target?.value)} onKeyDown={handleMobileKeyDown} onKeyPress={(e) => handleKeyUp(e, 'billing_phone')} />
                                        </Form.Item>
                                        <Form.Item
                                            label="Address"
                                            name="billing_address"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Please enter your address!',
                                                },
                                            ]}
                                        >
                                            <TextArea placeholder="Enter your address" value={addAddress?.billing_address} onChange={(e) => handleFormChange('billing_address', e?.target?.value)} onKeyDown={handleKeyDown} />
                                        </Form.Item>
                                    </div>
                                    :
                                    <></>
                            }
                        </div>

                    </div>

                    <div className=''>
                        <div className='flex justify-end items-center gap-5 '>
                            <Button className='py-3 px-5 bg-white hover:text-white items-center' onClick={handleClose}>Close</Button>
                            <Button className='py-3 px-5 bg-[#9C6644] text-white hover:text-black' type='primary' htmlType='submit' key='submit' disabled={mutation.isPending} >{editItem?.id != undefined ? 'Update Address' : 'Save Address'}</Button>

                        </div>

                    </div>


                </Form>
            </div>
        </Drawer>
    )
}