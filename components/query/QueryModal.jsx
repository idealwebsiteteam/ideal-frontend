'use client'
import React from "react";
import { Button, Form, Input, Modal, Select, Row, Col } from 'antd';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useApi } from "@/hooks/useApi";
import TextArea from 'antd/es/input/TextArea';
import { authHeader } from "@/utils/authHeader";
import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon";
import { useSelector } from "react-redux";

function QueryModal({ bulkOrder, productId, handleCancel, isModalOpen, setIsModalOpen, productName, image = null, message = "", file }) {
    const [form] = Form.useForm();
    const [bulkForm] = Form.useForm();
    const { loginData } = useSelector(state => state.auth);

    // bulk Api

    const handleBulkOrderApi = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/bulk-order', headers, data)

    }

    const bulkOrderFun = useMutation({
        mutationFn: (formData) => handleBulkOrderApi(formData),
        onError: (error) => {
            OpenNotificationWithIcon('error', error?.response?.data?.message, 2, "Bulk_order")
        },
        onSuccess: (data) => {
            setIsModalOpen(false)
            OpenNotificationWithIcon('success', 'Bulk Order enquiry sent successfully', 2, "Bulk_order");
            bulkForm.resetFields();
        }
    })

    //Conact Modal

    const handleModalContact = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/product-quotation', headers, data)

    }

    const contact = useMutation({
        mutationFn: (formData) => handleModalContact(formData),
        onError: (error) => {
            OpenNotificationWithIcon('error', error?.response?.data?.message, 2, "add_query")
        },
        onSuccess: (data) => {
            setIsModalOpen(false)
            OpenNotificationWithIcon('success', 'Contact enquiry sent successfully', 2, "add_query");
            form.resetFields();
        }
    })

    const handleModalSubmit = (values) => {
        if (bulkOrder == "query") {
            const formData = new URLSearchParams();
            formData.append('product_id', productId)
            formData.append('name', values?.name)
            formData.append('email', values?.email)
            formData.append('mobile', values?.mobile)
            formData.append('message', values?.message)
            console.log("file", file)
            if (file) formData.append('image', file)
            contact.mutate(formData)
        }
        if (bulkOrder == "bulk_order") {
            const formData = new URLSearchParams();
            formData.append('product_id', productId)
            formData.append('name', values?.name)
            formData.append('email', values?.email)
            formData.append('mobile_number', values?.mobile_number)
            formData.append('country_id', values?.country_id)
            formData.append('pincode', values?.pincode)
            formData.append('gst_no', values?.gst_no)
            formData.append('gst_comp_name', values?.gst_comp_name)
            formData.append('gst_address', values?.gst_address)
            formData.append('address', values?.address)
            formData.append('query', `User would like to inquire about the ${productName} product`)
            bulkOrderFun.mutate(formData)
        }

    }

    const countryApi = () => useApi('get', '/country-list', 'header');

    const { data: countryData } = useQuery({
        queryKey: ['country'],
        queryFn: countryApi
    })

    const handleKeyDown = (e) => {
        const { selectionStart, value } = e.target;

        if (e.key === ' ' && selectionStart === 0) {
            e.preventDefault();
            return;
        }

        if (e.key === ' ' && value.endsWith(' ')) {
            e.preventDefault();
            return;
        }
    };

    const handleKeyUp = (e, name) => {
        switch (name) {
            case 'pincode':
                if (isNaN(Number(e?.key))) {
                    e.preventDefault()
                }

                if (e?.target?.value?.length >= 6) {
                    e.preventDefault()
                }
                break;

            case 'gst_no':
                if (e?.target?.value?.length >= 15) {
                    e.preventDefault()
                }
                break;
            default:
                return

        }
    }

    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

    const handleMobileKeyDown = (e) => {
        const key = e.key;
        // Allow numeric keys (0-9), backspace, delete, and arrow keys
        if (!/[0-9]/.test(key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight'].includes(key)) {
            e.preventDefault();
        }
    }
    const validatePhoneNumber = (_, value) => {
        const phoneNumberPattern = /^[1-9][0-9]{9}$/; // Ensures 10 digits and does not start with 0
        if (!value) {
            return Promise.reject("");
        } else if (!phoneNumberPattern.test(value)) {
            return Promise.reject("mobile number must be 10 digits and cannot start with 0!");
        } else {
            return Promise.resolve();
        }
    }

    const validateGSTIN = (_, value) => {
        if (!value) {
            return Promise.reject(new Error('GST number is required!'));
        }
        if (!gstRegex.test(value)) {
            return Promise.reject(new Error('Invalid GST number format!'));
        }

        return Promise.resolve();
    };
    return (
        <>
            <Modal title={bulkOrder == 'query' ? "Product Inquiry Regarding " + productName : "Bulk Order Inquiry"} open={isModalOpen} onOk={handleCancel} onCancel={() => { handleCancel(); form.resetFields() }}
                footer={null}>
                <div className=''>
                    {
                        bulkOrder == 'query' &&
                        <Form
                            form={form}
                            autoComplete="off"
                            layout='vertical'
                            onFinish={handleModalSubmit}
                            initialValues={{
                                name: loginData?.userfullname,
                                email: loginData?.email,
                                mobile: loginData?.contactnumber && (typeof loginData?.contactnumber === "string" ? Number(loginData?.contactnumber) : loginData?.contactnumber),
                                message: message
                            }}
                        >
                            <Form.Item
                                label="Full Name"
                                name="name"
                                rules={[
                                    {
                                        required: true,
                                        message: "Please enter your Full Name"
                                    }
                                ]}
                            >
                                <Input placeholder='Enter your name' size='large' onKeyDown={handleKeyDown} />
                            </Form.Item>
                            <Form.Item
                                label="Email"
                                name="email"
                                rules={[
                                    { required: true, message: 'Please enter email id!' },
                                    { type: 'email', message: 'Please enter a valid email address!' }
                                ]}
                            >
                                <Input size='large' placeholder="Enter your Email" onKeyDown={handleKeyDown} />

                            </Form.Item>
                            <Form.Item
                                label="Mobile No"
                                name="mobile"
                                rules={[
                                    {
                                        required: true,
                                        message: "Please enter your mobile number"
                                    },
                                    {
                                        validator: validatePhoneNumber
                                    }
                                ]}
                            >
                                <Input inputMode="numeric" type='phone' size='large' placeholder="Enter your mobile number" maxLength={10} onKeyDown={handleMobileKeyDown} />
                            </Form.Item>
                            <Col>
                                <Form.Item
                                    label="Message"
                                    name="message"
                                    rules={[
                                        {
                                            required: true,
                                            message: "Please enter your message!",
                                        },
                                    ]}
                                >
                                    <TextArea maxLength={250} placeholder="Enter a message with a maximum length of 250 characters." onKeyDown={handleKeyDown} />
                                </Form.Item>
                            </Col>
                            <img src={image?.result} className="w-32 h-auto" />
                            <Form.Item
                            >
                                <div className='flex items-end justify-end'>
                                    <Button htmlType='submit' size='large' className='brand-solid-btn' type='primary' key='submit' >Send</Button>
                                </div>
                            </Form.Item>
                        </Form>
                    }
                    {
                        bulkOrder == 'bulk_order' &&
                        <Form
                            form={bulkForm}
                            autoComplete="off"
                            layout="vertical"
                            onFinish={handleModalSubmit}
                        >
                            <Row gutter={24}>
                                <Col span={12}>
                                    <Form.Item
                                        label="Full Name"
                                        name="name"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your Full Name",
                                            },
                                        ]}
                                    >
                                        <Input placeholder="Enter your name" size="large" onKeyDown={handleKeyDown} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="Email"
                                        name="email"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your email",
                                            },
                                        ]}
                                    >
                                        <Input size="large" placeholder="Enter your Email" onKeyDown={handleKeyDown} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="Phone Number"
                                        name="mobile_number"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your contact number",
                                            },
                                        ]}
                                    >
                                        <Input type="phone" size="large" placeholder="Enter your Contact number" onKeyDown={handleKeyDown} maxLength={10} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="Country"
                                        name="country_id"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter country name!",
                                            },
                                        ]}
                                    >
                                        <Select
                                            allowClear
                                            showSearch
                                            placeholder="Select Country"
                                            filterOption={(input, option) => option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0}
                                            options={countryData?.data?.map((item) => ({
                                                value: item?.id,
                                                label: item?.country_name,
                                            }))}
                                            size="large"
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="Pincode"
                                        name="pincode"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your pincode!",
                                            },
                                        ]}
                                    >
                                        <Input placeholder="Enter your pincode" size="large" onKeyDown={handleKeyDown} onKeyPress={(e) => handleKeyUp(e, "pincode")} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="GST No."
                                        name="gst_no"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your GST No!",
                                            },
                                            { validator: validateGSTIN }
                                        ]}
                                    >
                                        <Input placeholder="Enter your GST No" size="large" onKeyDown={handleKeyDown} onKeyPress={(e) => handleKeyUp(e, "gst_no")} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="GST Company Name"
                                        name="gst_comp_name"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your Company Name!",
                                            },
                                        ]}
                                    >
                                        <Input placeholder="GST Company" size="large" onKeyDown={handleKeyDown} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="GST Address"
                                        name="gst_address"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your GST address!",
                                            },
                                        ]}
                                    >
                                        <Input placeholder="Enter your GST Address" size="large" onKeyDown={handleKeyDown} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item
                                        label="Address"
                                        name="address"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please enter your address!",
                                            },
                                        ]}
                                    >
                                        <TextArea placeholder="Enter your address" size="large" onKeyDown={handleKeyDown} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item
                                        label="Add reason For Bulk Order"
                                        name="query"
                                        rules={[
                                            {
                                                required: true,
                                                message: "Please write a message",
                                            },
                                        ]}
                                    >
                                        <TextArea placeholder="You can enter up to 250 characters" size="large" onKeyDown={handleKeyDown} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <div className="flex items-end justify-end">
                                        <Button htmlType="submit" size="large" className="brand-solid-btn" type="primary" key="submit">
                                            Send
                                        </Button>
                                    </div>
                                </Col>
                            </Row>
                        </Form>
                    }
                </div>
            </Modal>
        </>
    )

}

export default QueryModal;