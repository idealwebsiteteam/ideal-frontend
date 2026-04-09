import React, { useEffect, useRef } from 'react';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { useMutation } from '@tanstack/react-query';
import { Button, Form, Input, InputRef } from 'antd';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import { useSelector } from 'react-redux';
const { TextArea } = Input;

interface ContactFormValues {
    first_name: string;
    last_name: string;
    email: string;
    contact_number: string;
    message: string;
}

interface ContactFormProps {
    isFocus: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ isFocus }) => {
    const { loginData } = useSelector((state: any) => state.auth);
    const firstNameRef = useRef<InputRef>(null);
    // const textAreaRef = useRef<TextArea>(null);

    const [form] = Form.useForm<ContactFormValues>();

    const handleContact = (data: URLSearchParams) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" });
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
                first_name: loginData?.userfullname,
                last_name: "",
                email: loginData?.email,
                contact_number: loginData?.contactnumber && (typeof loginData?.contactnumber === "string" ? Number(loginData?.contactnumber) : loginData?.contactnumber),
            });
        }
    }, [loginData, form]);

    const onFinish = (values: ContactFormValues) => {
        const formData = new URLSearchParams();
        formData.append('first_name', values.first_name);
        formData.append('last_name', values.last_name);
        formData.append('email', values.email);
        formData.append('contact_number', values.contact_number);
        formData.append('message', values.message);
        mutation.mutate(formData);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.key === ' ' && e.currentTarget.selectionStart === 0) e.preventDefault();
    };

    const handleMobileKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
        }
    };

    const validatePhoneNumber = (_: any, value: string) => {
        if (!value) {
            return Promise.resolve(); // Allow the required rule to handle empty values
        }

        const phoneNumberPattern = /^[1-9][0-9]{9}$/; // Ensures 10 digits and does not start with 0
        if (!phoneNumberPattern.test(value)) {
            return Promise.reject("Mobile number must be 10 digits and cannot start with 0!");
        }

        return Promise.resolve();
    };

    useEffect(() => {
        if (isFocus) {
            if (firstNameRef.current) {
                firstNameRef.current.focus();
            }
        }
    }, []);

    return (
        <Form form={form} className='w-100 row' onFinish={onFinish} layout='vertical' autoComplete='off'>
            <div className='form-row'>
                <Form.Item name="first_name" className="form-item" label={<span className="input-label">First Name</span>} rules={[{ required: true, message: 'Please enter First Name!' }]}>
                    <Input size='large' ref={firstNameRef} className='brand-input !border bg-[#F5F5F5] py-3' placeholder='Enter first name here' onKeyDown={handleKeyDown} />
                </Form.Item>
            </div>
            <div className="form-row">
                <Form.Item name="last_name" className='form-item' label={<span className="input-label">Last Name</span>} >
                    <Input size='large' className='brand-input !border bg-[#F5F5F5] py-3' placeholder='Enter last name here' onKeyDown={handleKeyDown} />
                </Form.Item>
            </div>

            <div className='form-row'>
                <Form.Item name="email" className='form-item' label={<span className="input-label">Email</span>} rules={[{ required: true, message: 'Please enter Email Id!' }, { type: 'email', message: 'Please enter a valid email address!' }]}>
                    <Input size='large' className='brand-input !border bg-[#F5F5F5] py-3' placeholder='Enter email here' onKeyDown={handleKeyDown} />
                </Form.Item>
            </div>

            <div className='form-row'>
                <Form.Item name="contact_number" className='form-item' label={<span className="input-label">Mobile Number</span>} rules={[{ required: true, message: "Please enter Mobile Number!" }, { validator: validatePhoneNumber }]}>
                    <Input inputMode="numeric" size='large' className='brand-input !border bg-[#F5F5F5] py-3' placeholder='Enter Mobile number here' maxLength={10} onKeyDown={handleMobileKeyDown} />
                </Form.Item>
            </div>

            <Form.Item name="message" className='message-item' label={<span className="input-label">Message</span>} rules={[{ required: true, message: 'Please write a message!' }]}>
                <TextArea maxLength={250} onKeyDown={handleKeyDown} rows={2} size='large' className='message_box !border bg-[#F5F5F5] py-3' placeholder='You can enter up to 250 characters' />
            </Form.Item>

            <Form.Item className='submit-btn w-full'>
                <Button htmlType="submit" size='large' className='brand-solid-btn lufga-font w-full' type='primary' disabled={mutation.isPending} loading={mutation.isPending}>
                    Submit
                </Button>
            </Form.Item>
        </Form>
    );
};

export default ContactForm;
