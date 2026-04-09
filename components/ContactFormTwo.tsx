import React, { useEffect, useRef } from 'react';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { useMutation } from '@tanstack/react-query';
import { Button, Form, Input, InputRef, Select } from 'antd';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import { useSelector } from 'react-redux';

const { TextArea } = Input;

interface ContactFormValues {
    first_name: string;
    city: string;
    email: string;
    contact_number: string;
    message: string;
}

interface ContactFormProps {
    isFocus: boolean;
}

const cityOptions = [
  { label: 'Andhra Pradesh', value: 'Andhra Pradesh' },
  { label: 'Arunachal Pradesh', value: 'Arunachal Pradesh' },
  { label: 'Assam', value: 'Assam' },
  { label: 'Bihar', value: 'Bihar' },
  { label: 'Chhattisgarh', value: 'Chhattisgarh' },
  { label: 'Goa', value: 'Goa' },
  { label: 'Gujarat', value: 'Gujarat' },
  { label: 'Haryana', value: 'Haryana' },
  { label: 'Himachal Pradesh', value: 'Himachal Pradesh' },
  { label: 'Jharkhand', value: 'Jharkhand' },
  { label: 'Karnataka', value: 'Karnataka' },
  { label: 'Kerala', value: 'Kerala' },
  { label: 'Madhya Pradesh', value: 'Madhya Pradesh' },
  { label: 'Maharashtra', value: 'Maharashtra' },
  { label: 'Manipur', value: 'Manipur' },
  { label: 'Meghalaya', value: 'Meghalaya' },
  { label: 'Mizoram', value: 'Mizoram' },
  { label: 'Nagaland', value: 'Nagaland' },
  { label: 'Odisha', value: 'Odisha' },
  { label: 'Punjab', value: 'Punjab' },
  { label: 'Rajasthan', value: 'Rajasthan' },
  { label: 'Sikkim', value: 'Sikkim' },
  { label: 'Tamil Nadu', value: 'Tamil Nadu' },
  { label: 'Telangana', value: 'Telangana' },
  { label: 'Tripura', value: 'Tripura' },
  { label: 'Uttar Pradesh', value: 'Uttar Pradesh' },
  { label: 'Uttarakhand', value: 'Uttarakhand' },
  { label: 'West Bengal', value: 'West Bengal' },

  { label: 'Andaman and Nicobar Islands', value: 'Andaman and Nicobar Islands' },
  { label: 'Chandigarh', value: 'Chandigarh' },
  { label: 'Dadra and Nagar Haveli and Daman and Diu', value: 'Dadra and Nagar Haveli and Daman and Diu' },
  { label: 'Delhi (NCT)', value: 'Delhi (NCT)' },
  { label: 'Jammu and Kashmir', value: 'Jammu and Kashmir' },
  { label: 'Ladakh', value: 'Ladakh' },
  { label: 'Lakshadweep', value: 'Lakshadweep' },
  { label: 'Puducherry', value: 'Puducherry' }
];

const ContactForm: React.FC<ContactFormProps> = ({ isFocus }) => {
    const { loginData } = useSelector((state: any) => state.auth);
    const firstNameRef = useRef<InputRef>(null);

    const [form] = Form.useForm<ContactFormValues>();

    const handleContact = (data: URLSearchParams) => {
        const headers = authHeader({ contentType: 'application/x-www-form-urlencoded' });
        return useApi('post', '/contact-us', headers, data);
    };

    const mutation = useMutation({
        mutationFn: (formData: URLSearchParams) => handleContact(formData),
        onError: (error: any) => {
            OpenNotificationWithIcon('error', error?.response?.data?.message, 2);
        },
        onSuccess: () => {
            form.resetFields();
            OpenNotificationWithIcon('success', 'We Will contact you shortly', 2);
        },
    });

    useEffect(() => {
        if (loginData?.id) {
            form.setFieldsValue({
                first_name: loginData?.userfullname || '',
                city: '',
                email: loginData?.email || '',
                contact_number:
                    loginData?.contactnumber &&
                    (typeof loginData?.contactnumber === 'string'
                        ? loginData?.contactnumber
                        : String(loginData?.contactnumber)),
            });
        }
    }, [loginData, form]);

    const onFinish = (values: ContactFormValues) => {
        const formData = new URLSearchParams();
        formData.append('first_name', values.first_name);
        formData.append('last_name', '');
        formData.append('city', values.city);
        formData.append('email', values.email);
        formData.append('contact_number', values.contact_number);
        formData.append('message', values.message);
        mutation.mutate(formData);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.key === ' ' && e.currentTarget.selectionStart === 0) e.preventDefault();
    };

    const handleMobileKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (
            !/[0-9]/.test(e.key) &&
            !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)
        ) {
            e.preventDefault();
        }
    };

    const validatePhoneNumber = (_: any, value: string) => {
        if (!value) {
            return Promise.resolve();
        }

        const phoneNumberPattern = /^[1-9][0-9]{9}$/;
        if (!phoneNumberPattern.test(value)) {
            return Promise.reject('Mobile number must be 10 digits and cannot start with 0!');
        }

        return Promise.resolve();
    };

    useEffect(() => {
        if (isFocus) {
            if (firstNameRef.current) {
                firstNameRef.current.focus();
            }
        }
    }, [isFocus]);

    return (
        <Form form={form} className='w-100 row' onFinish={onFinish} layout='vertical' autoComplete='off'>
            <div className='form-row'>
                <Form.Item
                    name="first_name"
                    className="form-item"
                    label={<span className="input-label">First Name</span>}
                    rules={[{ required: true, message: 'Please enter First Name!' }]}
                >
                    <Input
                        size='large'
                        ref={firstNameRef}
                        className='brand-input !border bg-[#F5F5F5] py-3'
                        placeholder='Enter first name here'
                        onKeyDown={handleKeyDown}
                    />
                </Form.Item>
            </div>

            <div className="form-row">
                <Form.Item
                    name="city"
                    className='form-item'
                    label={<span className="input-label">City</span>}
                    rules={[{ required: true, message: 'Please select City!' }]}
                >
                    <Select
                        size='large'
                        className='brand-input !border bg-[#F5F5F5]'
                        placeholder='Select city'
                        options={cityOptions}
                        showSearch
                        optionFilterProp="label"
                    />
                </Form.Item>
            </div>

            <div className='form-row'>
                <Form.Item
                    name="email"
                    className='form-item'
                    label={<span className="input-label">Email</span>}
                    rules={[
                        { required: true, message: 'Please enter Email Id!' },
                        { type: 'email', message: 'Please enter a valid email address!' }
                    ]}
                >
                    <Input
                        size='large'
                        className='brand-input !border bg-[#F5F5F5] py-3'
                        placeholder='Enter email here'
                        onKeyDown={handleKeyDown}
                    />
                </Form.Item>
            </div>

            <div className='form-row'>
                <Form.Item
                    name="contact_number"
                    className='form-item'
                    label={<span className="input-label">Mobile Number</span>}
                    rules={[
                        { required: true, message: 'Please enter Mobile Number!' },
                        { validator: validatePhoneNumber }
                    ]}
                >
                    <Input
                        inputMode="numeric"
                        size='large'
                        className='brand-input !border bg-[#F5F5F5] py-3'
                        placeholder='Enter Mobile number here'
                        maxLength={10}
                        onKeyDown={handleMobileKeyDown}
                    />
                </Form.Item>
            </div>

            <Form.Item
                name="message"
                className='message-item'
                label={<span className="input-label">Requirement Details</span>}
                rules={[{ required: true, message: 'Please write your requirement details!' }]}
            >
                <TextArea
                    maxLength={250}
                    onKeyDown={handleKeyDown}
                    rows={2}
                    size='large'
                    className='message_box !border bg-[#F5F5F5] py-3'
                    placeholder='You can enter up to 250 characters'
                />
            </Form.Item>

            <Form.Item className='submit-btn w-full'>
                <Button
                    htmlType="submit"
                    size='large'
                    className='brand-solid-btn lufga-font w-full'
                    type='primary'
                    disabled={mutation.isPending}
                    loading={mutation.isPending}
                >
                    Get Quote
                </Button>
            </Form.Item>
        </Form>
    );
};

export default ContactForm;