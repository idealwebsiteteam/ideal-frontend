'use client'
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFetchData } from '@/hooks/useFetchData';

const AccordionItem = ({ title, content, isOpen, toggleOpen }) => {
    return (
        <div className="border border-gray-200 rounded-lg mb-2 overflow-hidden">
            <motion.button
                className="w-full text-left p-4 focus:outline-none flex justify-between items-center"
                onClick={toggleOpen}
                whileHover={{ backgroundColor: '#f3f4f6' }}
                whileTap={{ scale: 0.99 }}
            >
                <span>{title}</span>
                <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className='ml-2'
                >
                    +
                </motion.span>
            </motion.button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                            open: { opacity: 1, height: "auto" },
                            collapsed: { opacity: 0, height: 0 }
                        }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                        <div className="p-4 border-t border-gray-200">
                            {content}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const Accordion = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const { queryData: faqData, isLoading } = useFetchData('get', '/get-faq-list', 'contactfaq')


    const newFaqData = faqData?.data?.map((item) => {
        const formattedAnswer = item?.answer.split('\n').map((line, idx) => {
            if (line.trim() !== '') {
                return ` ${line}`;
            }
            return '';
        }).join('<br />');

        return {
            key: String(item?.id),
            label: item?.question,
            children: formattedAnswer
        }
    })

    const items = [
        {
            title: "Why Choose Ideal Coffee Machines?",
            content: <div>
                <p>Why Choose Ideal Coffee Machines?</p>
                <ul className='ml-4'>
                    <li className='list-decimal'>It is exceptional in quality and performance.</li>
                    <li className='list-decimal'>It has innovative features.</li>
                    <li className='list-decimal'>It has a stylish design.</li>
                    <li className='list-decimal'>It has user-friendly operation.</li>
                    <li className='list-decimal'>It is reliable and durable.</li>
                </ul>
            </div>
        },
        {
            title: "What Sets Ideal Coffee Apart From Its Competitors?",
            content: <div>
                <ul className='ml-4'>
                    <li className='list-decimal'>We provide after-sale services even in remote areas.</li>
                    <li className='list-decimal'>We provide video call assistance.</li>
                    <li className='list-decimal'>We provide express delivery of spare parts at any location.</li>
                </ul>
            </div>
        },
        {
            title: "Are Ideal Coffee Machines Suitable for Commercial Use?",
            content: <div>
                <p>Yes, it is suitable for commercial use as it has:</p>
                <ul className='ml-4'>
                    <li className='list-decimal'>Full metal body</li>
                    <li className='list-decimal'>Triple boiler machine</li>
                    <li className='list-decimal'>Designed in Italy</li>
                </ul>
            </div>
        },
        {
            title: "Do Ideal Coffee Machines Come With a User Guide?",
            content: <div>
                <p>Yes, Ideal Coffee Machines come with a user guide to help customers in each step. Also, to give our clients better assistance, we provide a video call support feature for all.
                </p>

            </div>
        }
    ];

    return (
        <div className="p-[6%] w-full flex flex-col gap-8 md:flex-row justify-between ">
            <h2 className='main-heading mid'>Frequently Asked <br /> Questions</h2>
            <div className='max-w-[750px] w-full md:w-[70%]'>
                {newFaqData?.map((item, index) => (
                    <AccordionItem
                        key={index}
                        title={item?.label}
                        // content={item?.children}
                        content={<div dangerouslySetInnerHTML={{ __html: item?.children }} />} // Render HTML

                        isOpen={index === openIndex}
                        toggleOpen={() => setOpenIndex(index === openIndex ? -1 : index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Accordion;