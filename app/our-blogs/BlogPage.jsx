
'use client'
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PinContainer } from '@/components/3d-pin';
import { Tabs, Input, Button, Pagination, Spin } from 'antd';
import '@/app/styles/home.scss';
import { useApi } from '@/hooks/useApi';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';

function BlogCarousel({
    limit = 10,
    blogs_category = "",
}) {
    // Ensure blogs_category is always a string
    const validCategory = typeof blogs_category === 'string' ? blogs_category : "";

    const navigation = useRouter();
    const screenSize = useSelector(state => state?.ui?.screenSize);
    const isLgScreen = screenSize >= 1080;
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchValue, setSearchValue] = useState("");

    // Define fetchBlogs outside of useQuery
    const fetchBlogs = async () => {
        const formData = new URLSearchParams();
        formData.append("limit", limit.toString());
        formData.append("page_number", currentPage.toString());
        if (searchTerm) formData.append("search", searchTerm);

        return await useApi(
            'post',
            "/get-all-blog",
            {
                "Accept": "application/json",
                "Content-Type": "application/x-www-form-urlencoded",
            },
            formData,
            validCategory
        );
    };

    // Use useQuery properly
    const { data: queryData, isLoading } = useQuery({
        queryKey: ['blogs', currentPage, limit, searchTerm, validCategory],
        queryFn: fetchBlogs,
        staleTime: 5 * 60 * 1000, // 5 minutes cache
    });

    const handleSearch = () => {
        setSearchTerm(searchValue);
        setCurrentPage(1);
    };

    const handleReset = () => {
        setSearchValue("");
        setSearchTerm("");
        setCurrentPage(1);
    };

    const onChange = (key) => {
        if (key === "all") {
            navigation.push("/our-blogs", { scroll: false });
        } else {
            navigation.push("/our-blogs/category/" + key, { scroll: false });
        }
    };

    const tabItems = [
        {
            key: "all",
            label: "All"
        },
        ...(queryData?.blogCat || []).map((item) => ({
            key: item?.slug,
            label: item?.category_name,
        }))
    ];

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Calculate total items for pagination
    const totalItems = queryData?.total_pages ? queryData.total_pages * limit : 0;

    return (
        <>
            <section className='w-full h-[40vh] sm:h-[55vh] lg:h-[80vh] lg:min-h-[350px] relative flex items-center justify-center bg-no-repeat bg-cover bg-bottom ' style={{ backgroundImage: `url(https://res.cloudinary.com/dol9rupin/image/upload/v1767682176/our_blogs_1.5x_ibtgph.png)` }}>
                <div className="banner_content">
                    {/* <motion.h2
                        initial={{
                            y: -250,
                            opacity: 0
                        }}
                        viewport={{
                            once: true
                        }}
                        whileInView={{
                            y: 0,
                            opacity: 1
                        }}
                        transition={{
                            duration: 0.45,
                            delay: 0.2
                        }}
                        className='main-heading mid text-white'
                    >Our Blogs</motion.h2> */}
                </div>
            </section>
            <section className="blog-page mb-8 px-4 md:px-8 lg:px-12 xl:px-20">
                {isLoading ? (
                    <div className='mt-10 flex justify-center'><Spin size="large" /></div>
                ) : (
                    <div className="mt-[6%]">
                        <div className='flex flex-col gap-5 lg:flex-row lg:justify-between lg:items-center'>
                            <motion.h2
                                className='text-4xl md:text-5xl lg:text-5xl'
                                initial={{
                                    x: -150,
                                    opacity: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                whileInView={{
                                    x: 0,
                                    opacity: 1
                                }}
                                transition={{
                                    duration: 0.45,
                                    delay: 0.2
                                }}
                            >
                                Read Our Latest Blog
                            </motion.h2>
                            <div style={{ marginBottom: 16 }} className='flex'>
                                <Input
                                    placeholder="Search blogs..."
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    style={{ width: 200, marginRight: 8 }}
                                    size='large'
                                    className='flex-grow lg:flex-grow-0'
                                />
                                <Button onClick={handleSearch} type="primary" style={{ marginRight: 8 }} size='large'>
                                    Search
                                </Button>
                                <Button onClick={handleReset} size='large'>Reset</Button>
                            </div>
                        </div>

                        <div className='w-full flex flex-col lg:flex-row items-start gap-14 mt-4 lgLmt-12 mb-14'>
                            <div className='pt-4 lg:sticky lg:top-[120px] z-30 w-full overflow-hidden lg:w-[220px]'>
                                <Tabs
                                    tabPosition={isLgScreen ? "left" : "top"}
                                    activeKey={validCategory || "all"}
                                    onChange={onChange}
                                    items={tabItems}
                                />
                            </div>

                            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto z-10 w-full lg:w-1/2 lg:flex-grow'>
                                {!queryData?.blogs || queryData.blogs.length === 0 ? (
                                    <div>
                                        <h3 className='text-lg md:text-xl text-brand-primary mt-5'>No Blogs</h3>
                                    </div>
                                ) : (
                                    queryData.blogs.map((blog, i) => (
                                        <div key={blog?.id || i}>
                                            <PinContainer
                                                title="Read more"
                                                href={`/our-blogs/${blog?.slug}`}
                                            >
                                                <div className="w-full flex flex-col">
                                                    <img
                                                        className="aspect-[1.5] w-full object-cover rounded-xl rounded-b-none"
                                                        src={`${queryData?.path || ''}${blog?.image || ''}`}
                                                        alt={blog?.title || "Blog image"}
                                                    />
                                                    <div className='p-5'>
                                                        <h3 className="!pb-3 !m-0 text-xl sm:text-xl lg:text-2xl">
                                                            {blog?.title}
                                                        </h3>
                                                        <div className="text-[#756a5d] text-base sm:text-lg leading-snug">
                                                            Date: {formatDate(blog?.created_at)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </PinContainer>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div className='mt-12 md:mt-20 lg:mt-24'>
                            {totalItems > 0 && (
                                <Pagination
                                    align="center"
                                    current={currentPage}
                                    onChange={setCurrentPage}
                                    total={totalItems}
                                    pageSize={limit}
                                />
                            )}
                        </div>
                    </div>
                )}
            </section>
        </>
    );
}

export default BlogCarousel;