"use client"
import React from 'react'
import { Collapse } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import { useFetchData } from '@/hooks/useFetchData';

const { Panel } = Collapse;

function FaqsDemo() {
  const faqs = [
    "Who should use the app?",
    "What features does the app offer?",
    "Is the app free to use?",
    "How do I create an account?",
  ];

  const customExpandIcon = ({ isActive }) =>
    isActive ? (
      <MinusOutlined className="text-2xl text-[#000]" />
    ) : (
      <PlusOutlined className="text-2xl text-[#000]" />
    );


  const { queryData: faqData, isLoading } = useFetchData('get', '/get-faq-list', 'contactfaq')

  const newFaqData = faqData?.data?.map((item) => {
    return {
      key: String(item?.id),
      label: item?.question,
      children: item?.answer
    }
  })

  const firstHalfFaqs = newFaqData?.slice(0, Math.ceil(newFaqData.length / 2));
  const secondHalfFaqs = newFaqData?.slice(Math.ceil(newFaqData.length / 2));

  return (
    <div className='bg-[#FFF8F0] px-5 py-5 md:px-10 md:py-10 xl:px-20 xl:py-[100px]'>
      <TextAnimate once={true} animation="blurInUp" by="character" as="h2" className='main-heading mid mb-8 text-center'>
        FAQ’s!
      </TextAnimate>
      {!isLoading &&
        <div className="flex flex-col lg:flex-row gap-0 w-full justify-center items-start lg:gap-9">
          <div className='w-full'>
            {firstHalfFaqs?.map((faq, index) => (
              <Collapse
                key={index}
                expandIcon={customExpandIcon}
                expandIconPosition="end"
                className="bg-[#FBEAD9] rounded-lg border-[#9C6644] shadow-md mb-5 w-full"
              >
                <Panel
                  header={faq.label}
                  key={index}
                  className="text-base"
                >
                  <p className="text-gray-700">
                    {faq.children}
                  </p>
                </Panel>
              </Collapse>
            ))}
          </div>
          <div className='w-full'>
            {secondHalfFaqs?.map((faq, index) => (
              <Collapse
                key={index}
                expandIcon={customExpandIcon}
                expandIconPosition="end"
                className="bg-[#FBEAD9] rounded-lg border-[#9C6644] shadow-md mb-5 w-full"
              >
                <Panel
                  header={faq.label}
                  key={index}
                  className="text-base"
                >
                  <p className="text-gray-700">
                    {faq.children}
                  </p>
                </Panel>
              </Collapse>
            ))}
          </div>
        </div>
      }
    </div>
  )
}

export default FaqsDemo