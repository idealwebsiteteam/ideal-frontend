
'use client'
import React, { useEffect, useRef, useState } from 'react'
import { Avatar, Button, Col, Dropdown, Row } from 'antd'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import '../../app/styles/header.scss'
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '@/redux/loginDetails/authSlice'
import { useRouter } from 'next/navigation'
import { authHeader } from '@/utils/authHeader'
import { useApi } from '@/hooks/useApi'
import { updateScreenSize } from '@/redux/uiSlice'
import { signOut } from 'next-auth/react'
import { mainCartData, updateRadioValue } from '@/redux/cartDataDeails/dynamicCartSlice'
import { UserOutlined } from '@ant-design/icons';
import { useFetchData } from '@/hooks/useFetchData'

function Header() {
    const dispatch = useDispatch();
    const [isSmallScreen, setIsSmallScreen] = useState(false);

    useEffect(() => {
        // Debounce function to limit the number of updates
        const debounce = (func, wait) => {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        };

        // Memoize the check function using useCallback
        const checkScreenSize = debounce(() => {
            const width = window.innerWidth;
            setIsSmallScreen(width < 1362);
            dispatch(updateScreenSize(width));
        }, 250); // 250ms debounce delay

        // Only run on client side
        if (typeof window !== 'undefined') {
            checkScreenSize();
            window.addEventListener('resize', checkScreenSize);

            return () => {
                window.removeEventListener('resize', checkScreenSize);
                checkScreenSize.cancel?.(); // Clean up any pending debounce
            };
        }
    }, [dispatch]); // Add dispatch to dependencies

    const [currentMenu, setCurrentMenu] = useState(null)
    const [currentMegaMenuHeight, setCurrentMegaMenuHeigh] = useState(450)
    const [coffeeMachineType, setCoffeeMachineType] = useState(6)

    // console.log("coffeeMachineType", coffeeMachineType)

    const { cartData } = useSelector(state => state.dynamicCart)
    const { token } = useSelector(state => state.auth)
    const pathname = usePathname()

    const router = useRouter()
    const megaMenuRef = useRef(null)
    const menuAccordionRef = useRef(null)

    // const fetchCartData = () => {
    //     const headers = authHeader()
    //     return useApi('get', '/cart', headers)
    // }

    // const { data: cartHeadData, isLoading, status: cartHeadStatus } = useQuery({
    //     queryKey: ['cartHeadData'],
    //     queryFn: token && fetchCartData,
    // })

    // left header api

    // const getLeftHeader = () => {
    //     const headers = authHeader()
    //     return useApi('get', '/left-header', headers)
    // }

    // const { data: leftHeaderData, Loading, status: leftHeaderStatus } = useQuery({
    //     queryKey: ['leftHeader'],
    //     queryFn: getLeftHeader,
    // })

    const { queryData: leftHeaderData, isLoading } = useFetchData('get', '/left-header', 'leftHeader')

    const seenMenuNames = new Set();

    const handleLogout = async (type) => {
        await signOut({ redirect: false });
        dispatch(logout())
        dispatch(mainCartData([]))
        dispatch(updateRadioValue(""))
        localStorage.setItem('tabKey', type)
        localStorage.removeItem('token');
        localStorage.removeItem('dynamicCart');
        // router.replace('/login')
        router.push('/signin');
    }

    const handleLogin = (type) => {
        localStorage.setItem('tabKey', type);
        router.push('/signin');
    }

    const isWhiteByPathName =
        pathname === '/cart'
        || pathname === '/signin'
        || pathname === '/gallery'
        || pathname === '/wishlist'
        || pathname === '/edit-profile'
        || pathname === '/trackorder'
        || pathname === '/address'
        || pathname === '/checkout'
        || pathname === '/forgot-password'
        || pathname === '/reset-password'
        || pathname === '/terms-and-conditions'
        || pathname === '/privacy-policy'
        || pathname === '/cart'
        || pathname === '/features'
        || pathname.includes('/product')
        || pathname.includes('/articles')
        || pathname.includes('/order-success')
        || pathname.includes('/order-cancelled')
        || pathname.includes('/order-failed')
        || pathname.includes('/brewers/')

    const [isWhite, setIsWhite] = useState(isWhiteByPathName ? true : false)

    const { scrollY } = useScroll();

    const [visible, setVisible] = useState(true);
    const [isInTop, setIsInTop] = useState(isWhiteByPathName ? false : true)
    const [isMegaVisible, setIsMegaVisible] = useState(false)

    useMotionValueEvent(scrollY, "change", (current) => {
        if (current > 150) {
            setIsInTop(false)
            setIsWhite(true)
            if (typeof current === "number") {
                let direction = current - scrollY.getPrevious();
                if (direction < 0) {
                    setVisible(true);
                } else {
                    setVisible(false);
                }
            }
        } else {
            if (!isWhiteByPathName) {
                setIsWhite(isMegaVisible ? true : false)
                setIsInTop(true)
            }
        }
    });

    const items = [
        {
            key: '1',
            label: (
                <Link href="/edit-profile">
                    Profile
                </Link>


            ),

        },
        {
            key: '2',
            label: (
                <Link href="/trackorder">
                    My Orders
                </Link >
            ),

        },
        {
            key: '3',
            label: (
                <Link href="/address">
                    Address
                </Link>
            ),

        },
        {
            key: '4',
            label: (
                <Button type='primary' danger onClick={() => handleLogout('1')}>
                    Logout
                </Button>
            ),

        }
    ];

    useEffect(() => {
        // alert(isWhiteByPathName)
        setTimeout(() => {
            // console.log("now changed")
            setIsWhite(isWhiteByPathName ? true : isMegaVisible ? true : false)
            setVisible(true)
        }, 100);
    }, [pathname])

    const handleMouseEnter = (type) => {
        setIsWhite(true)
        setCurrentMenu(type)
        setIsMegaVisible(true)
    }

    const handleMegaMenuClick = () => {
        setIsWhite(isWhiteByPathName ? true : !isMegaVisible)
        setIsMegaVisible((prev) => !prev)
    }
    const handleMegaMenuLeave = () => {
        if (!isSmallScreen) {
            setCurrentMenu('')
            setIsMegaVisible(false)
            if (isInTop) {
                setIsWhite(isWhiteByPathName ? true : false)
            }
        }
    }

    const rightLinks = [
        { name: 'IOT', link: 'http://8.217.179.195/login', dropDownString: '' },
        { name: 'SERVICES', link: '/services', dropDownString: '' },
        { name: 'OUR BLOGS', link: '/our-blogs', dropDownString: '' },
        { name: 'ABOUT US', link: '/about-us', dropDownString: '' },
        { name: 'GALLERY', link: '/gallery', dropDownString: '' },
        { name: 'GET IN TOUCH', link: '/contact', dropDownString: '' },
    ]

    useEffect(() => {
        if (isSmallScreen) {
            if (menuAccordionRef?.current) {
                setCurrentMegaMenuHeigh(menuAccordionRef?.current.offsetHeight + 85)
            }
        } else {
            if (megaMenuRef.current) {
                setCurrentMegaMenuHeigh(megaMenuRef.current.offsetHeight + 85)
            }
        }
    }, [currentMenu])

    useEffect(() => {
        setIsMegaVisible(false)
        setIsWhite(false)
    }, [pathname])

    let newArr = [];
    return (
        <>
            {/* static navbar  */}
            <AnimatePresence mode="wait">
                <motion.div
                    initial={{
                        y: "0px",
                        height: 100
                    }}
                    // whileInView={{ y: "0", }}
                    animate={{
                        y: visible 
                            ? 0 
                            : (isSmallScreen || pathname.includes('/product')) 
                                ? 0 
                                : -100,
                        height: isMegaVisible ? isSmallScreen ? "100vh" : currentMegaMenuHeight : 100
                    }}
                    onMouseLeave={handleMegaMenuLeave}
                    className={`header overflow-hidden ${isWhite ? "bg-white border-b-[1.5px] border-gray-400" : "bg-transparent"}`}>
                    <div className='heading h-[70px] flex items-center w-full'>
                        <div className="items-center w-full flex justify-between xl:grid xl:grid-cols-12">
                            <div className='relative z-10 flex justify-start items-center xl:col-span-5'>
                                <div className='header-list hidden xl:block'>
                                    <ul className={`${isWhite ? " text-black" : " text-white"}`}>
                                        {

                                            leftHeaderData?.data?.map((item) => {
                                                if (!seenMenuNames.has(item?.menu_name)) {
                                                    seenMenuNames.add(item?.menu_name);
                                                    return < Link onMouseEnter={() => { Boolean(item?.menu_name) ? handleMouseEnter(item?.menu_name) : handleMegaMenuLeave() }} key={item?.menu_name} href={item?.menu_name == "Coffee Machine" ? `/commercial-coffee-machines` : `/category/${item?.categories?.slug}`} className='whitespace-nowrap flex gap-1.5 items-center hover:text-inherit hover:text-opacity-80'>{item?.menu_name} {Boolean(item?.menu_name) && downArrow()}</Link>

                                                }
                                                return null;
                                            })

                                        }
                                    </ul>
                                </div>
                                <div className='flex justify-between md:justify-start lg:justify-center gap-5 items-center'>
                                    <div className={`hamburger xl:hidden ${isMegaVisible ? " is-active" : ""} ${isWhite ? "invert" : ""}`} id="hamburger-1" onClick={handleMegaMenuClick}>
                                        <span className="line"></span>
                                        <span className="line"></span>
                                        <span className="line"></span>
                                    </div>
                                    <div className='logo xl:col-span-2'>
                                        <Link href='/'>
                                            {isWhite
                                                ? <img src='/images/product_logo.png' alt="Logo" className='xl:hidden w-[80px] sm:w-auto max-w-[140px]' />
                                                : <img src='/images/logo-light.png' alt="Logo" className='xl:hidden w-[80px] sm:w-auto max-w-[140px]' />
                                            }
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className='relative z-0 logo xl:col-span-2'>
                                <Link href='/'>
                                    {isWhite
                                        ? <img src='/images/product_logo.png' alt="Logo" className='hidden xl:block w-[80px] sm:w-auto max-w-[140px]' />
                                        : <img src='/images/logo-light.png' alt="Logo" className='hidden xl:block w-[80px] sm:w-auto max-w-[140px]' />
                                    }
                                </Link>
                            </div>
                            <div className='relative z-10 xl:col-span-5'>
                                <div className='header-list'>
                                    <ul className={`${isWhite ? "text-black" : " text-white"} justify-end`}>
                                        {rightLinks.map((item) => (
                                            <Link onMouseEnter={() => { Boolean(item.dropDownString) ? handleMouseEnter(item.dropDownString) : handleMegaMenuLeave() }} key={item.name} href={item.link} className='whitespace-nowrap hidden xl:flex gap-1.5 items-center hover:text-inherit hover:text-opacity-80'>{item.name} {Boolean(item.dropDownString) && downArrow()}</Link>
                                        ))}
                                        <Link href={'/cart'} className={`relative py-2 hover:text-inherit hover:text-opacity-80 ${isWhite ? "text-black" : " text-white"}`}>
                                            {cartData?.length > 0
                                                && <div className="-top-1.5 absolute left-3">
                                                    <p className="flex h-2 w-2 items-center justify-center rounded-full bg-brand-primary p-3 text-xs text-white">{cartData?.length > 0 ? cartData?.reduce((total, item) => total + item.quantity, 0) : 0}</p>
                                                </div>
                                            }

                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="file: h-6 w-6">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                                            </svg>
                                        </Link>
                                        {
                                            token ?
                                                <div className='flex gap-3' >
                                                    <Link href='/wishlist' className='whitespace-nowrap flex gap-1.5 items-center hover:text-inherit hover:text-opacity-80'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                                        </svg>
                                                    </Link>
                                                    <Dropdown
                                                        menu={{
                                                            items
                                                        }}
                                                        placement="bottomLeft"
                                                        arrow
                                                    >
                                                        <Avatar size={44} icon={<UserOutlined />} />
                                                    </Dropdown>
                                                </div>
                                                :
                                                <div className='flex gap-3'>
                                                    <button className="text-[15px] uppercase" onClick={() => handleLogin('1')}>Sign in</button>
                                                </div>
                                        }
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    {isSmallScreen &&
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isMegaVisible ? 1 : 0 }}
                            className='w-full pt-4 xl:hidden overflow-auto h-full pr-1'
                            key={isMegaVisible}
                            transition={{
                                duration: 0.8,
                                delay: !isMegaVisible ? 2 : 0
                            }}
                        >
                            <Link href='/' className='my-3 border-b border-black uppercase text-lg py-2 w-full overflow-hidden flex justify-between items-center'>
                                Home
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                            </Link>
                            {[...new Map(leftHeaderData?.data?.map(item => [item.menu_name, item])).values()].map((item, i) => {
                                return (
                                    <motion.button
                                        key={item?.menu_name}
                                        className='my-3 border-b border-black text-lg py-2 w-full overflow-hidden flex flex-col justify-start'
                                        onClick={() => {
                                            if (item?.menu_name === currentMenu) {
                                                setCurrentMenu('')
                                            } else {
                                                setIsMegaVisible(true)
                                                setIsWhite(true)
                                                setCurrentMenu(item?.menu_name)
                                            }
                                        }}
                                        initial={{
                                            height: "44px"
                                        }}
                                        animate={{
                                            height: currentMenu === item?.menu_name ? (currentMegaMenuHeight - 30) : "44px"
                                        }}
                                        transition={{
                                            ease: "linear",
                                            duration: 0.3
                                        }}
                                    >
                                        <div className="flex justify-between items-center w-full">
                                            <span className='uppercase'>
                                                {item.menu_name}
                                            </span>
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 duration-300 ${currentMenu === item?.menu_name ? "rotate-180" : ""}`}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                            </svg>
                                        </div>
                                        {currentMenu &&
                                            <motion.div
                                                ref={menuAccordionRef}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: currentMenu === item?.menu_name ? 1 : 0 }}
                                                key={currentMenu}
                                                transition={{
                                                    duration: 0.8,
                                                    delay: !(currentMenu === item?.menu_name) ? 2 : 0
                                                }}
                                                className='w-full'
                                            >
                                                {/* {console.log("leftHeaderData", leftHeaderData?.data)} */}
                                                {leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu).length > 1
                                                    ?
                                                    <div className='grid grid-cols-4 gap-14 py-4'>
                                                        {leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu).length > 1 && (
                                                            <div className='border-b xl:border-b-0 xl:border-r border-gray-300 pb-4 xl:pr-4 col-span-4'>
                                                                <p className='text-sm text-left'>Elevate your coffee ritual with our cutting-edge coffee machines: Explore Our Collection
                                                                </p>
                                                                <div className='flex flex-wrap gap-4 items-center mt-5 '>
                                                                    {leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu)?.sort((a, b) => a?.category_orderwise - b?.category_orderwise).map((itm, idx) => (
                                                                        <button onClick={(e) => {
                                                                            e.stopPropagation()
                                                                            setCoffeeMachineType(itm?.categories?.id)
                                                                        }} className={`text-lg hover:text-brand-primary duration-300 whitespace-nowrap cursor-pointer ${coffeeMachineType === itm?.categories?.id ? "text-brand-primary underline" : ""}`}><h3>{itm?.categories?.name.replace(/-/g, " ")}</h3></button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                        <div className='col-span-4'>
                                                            <div className='overflow-auto'>
                                                                <div className='flex gap-8 items-center w-max'>
                                                                    {leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu)
                                                                        ?.find(itm => itm?.categories?.id === coffeeMachineType) // Find the matching category for hover
                                                                        ?.products?.sort((a, b) => a?.order_wise - b?.order_wise)?.map((menuItem, i) => (
                                                                            <Link key={i} href={`/product/${menuItem?.slug}`} className='w-[180px] sm:w-[250px]'>
                                                                                <img src={`${leftHeaderData?.path[0]?.baseurl}${leftHeaderData?.path[0]?.product_url}/${menuItem?.image}`} alt="" className='w-full aspect-square object-cover object-center ' />
                                                                                <h3 className='text-lg mt-3 text-left'>{menuItem?.name}</h3>
                                                                            </Link>
                                                                        ))
                                                                    }
                                                                </div>
                                                            </div>
                                                            <div className='flex justify-end pt-4'>
                                                                <Button type='primary' size='large' href={leftHeaderData?.data?.find(item => item?.categories?.id === coffeeMachineType)?.categories?.slug === 'commercial-coffee-machine' ? '/commercial-coffee-machines' : `/category/${leftHeaderData?.data?.find(item => item?.categories?.id === coffeeMachineType)?.categories?.slug}`}>See All</Button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    :
                                                    leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu).map((item, index) => (
                                                        <div className='grid grid-cols-4 gap-6 xl:gap-14 py-4'>
                                                            <div className='border-b xl:border-b-0 xl:border-r border-gray-300 pb-4 xl:pr-4 col-span-4'>
                                                                <p className='text-sm text-left'>{item?.categories?.description}</p>
                                                            </div>
                                                            <div className='col-span-4'>
                                                                <div className='overflow-auto'>
                                                                    <div className='flex gap-8 items-center w-max'>
                                                                        {item?.products?.sort((a, b) => a?.order_wise - b?.order_wise)?.map((menuItem) => {
                                                                            return (
                                                                                <Link href={`/product/${menuItem?.slug}`} key={menuItem?.id} className='w-[180px] sm:w-[250px]'>
                                                                                    <img src={`${leftHeaderData?.path[0]?.baseurl}${leftHeaderData?.path[0]?.product_url}/${menuItem?.image}`} alt="" className='w-full aspect-square object-cover object-center ' />
                                                                                    <h3 className='text-lg mt-3 text-left '>{menuItem?.name}</h3>
                                                                                </Link>
                                                                            )
                                                                        })}

                                                                    </div>
                                                                </div>
                                                                <div className='flex justify-end pt-4'>
                                                                    <Button type='primary' size='large' href={`/category/${item?.categories?.slug}`}>See All</Button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))

                                                }

                                            </motion.div>
                                        }
                                    </motion.button>
                                )
                            })}
                            {rightLinks?.map((item, i) => {
                                return (
                                    <Link href={item?.link} key={i} className='my-3 border-b border-black text-lg py-2 w-full overflow-hidden flex justify-between items-center'>
                                        {item?.name}
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                        </svg>
                                    </Link>
                                )
                            })}
                        </motion.div>
                    }
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: Boolean(currentMenu) ? 1 : 0 }}
                        key={currentMenu}
                        className='w-full pt-4 hidden xl:block'
                        ref={megaMenuRef}
                        transition={{
                            duration: 0.8,
                            delay: !isMegaVisible ? 2 : 0
                        }}
                    >
                        {Boolean(currentMenu) && (
                            leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu).length > 1
                                ? (
                                    <div className='grid grid-cols-4 gap-14 py-4'>
                                        {leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu).length > 1 && (
                                            <div className='flex flex-col gap-6 border-r border-gray-300 pr-4'>
                                                <div>
                                                    <h2 className='text-4xl mb-4'>{currentMenu}</h2>
                                                    <p>Elevate your coffee ritual with our cutting-edge coffee machines: Explore Our Collection</p>
                                                </div>

                                                {leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu)?.sort((a, b) => a?.category_orderwise - b?.category_orderwise)?.map((itm, idx) => (
                                                    <Link
                                                        key={idx}
                                                        onMouseEnter={() => setCoffeeMachineType(itm?.categories?.id)}
                                                        href={itm?.categories?.slug === 'commercial-coffee-machine' ? '/commercial-coffee-machines' : `/category/${itm?.categories?.slug}`}
                                                        className={`text-2xl hover:text-brand-primary duration-300 cursor-pointer ${coffeeMachineType === itm?.categories?.id ? "text-brand-primary underline" : ""}`}
                                                    >
                                                        <h3>{itm?.categories?.name.replace(/-/g, " ")}</h3>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                        <div className='col-span-3'>
                                            <div className='flex justify-between pb-8 items-end'>
                                                <h5 className='text-3xl'>Featured Products</h5>
                                                <Button type='primary' size='large' href={leftHeaderData?.data?.find(item => item?.categories?.id === coffeeMachineType)?.categories?.slug === 'commercial-coffee-machine' ? '/commercial-coffee-machines' : `/category/${leftHeaderData?.data?.find(item => item?.categories?.id === coffeeMachineType)?.categories?.slug}`}>See All</Button>
                                            </div>
                                            <div className='grid grid-cols-3 gap-14'>
                                                {leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu)
                                                    ?.find(itm => itm?.categories?.id === coffeeMachineType) // Find the matching category for hover
                                                    ?.products?.sort((a, b) => a?.order_wise - b?.order_wise)?.map((menuItem, i) => (
                                                        <Link key={i} href={`/product/${menuItem?.slug}`}>
                                                            <img src={`${leftHeaderData?.path[0]?.baseurl}${leftHeaderData?.path[0]?.product_url}/${menuItem?.image}`} alt="" className='w-full aspect-square object-cover object-center ' />
                                                            <h3 className='text-2xl mt-3'>{menuItem.name}</h3>
                                                        </Link>
                                                    ))
                                                }
                                            </div>

                                        </div>
                                    </div>
                                ) : (
                                    leftHeaderData?.data?.filter(item => item?.menu_name === currentMenu).map((item, index) => (
                                        <div key={index} className='grid grid-cols-4 gap-14 py-4'>
                                            <div className='border-r border-gray-300 pr-4'>
                                                <h2 className='text-4xl mb-4'>{item?.menu_name}</h2>
                                                <p>{item?.categories?.description}</p>
                                            </div>
                                            <div className='col-span-3'>
                                                <div className='flex justify-between pb-8 items-end'>
                                                    <h5 className='text-3xl'>Featured Products</h5>
                                                    <Button type='primary' size='large' href={`/category/${item?.categories?.slug}`}>See All</Button>
                                                </div>
                                                <div className='grid grid-cols-3 gap-14'>
                                                    {item?.products?.sort((a, b) => a?.order_wise - b?.order_wise)?.map((menuItem) => (
                                                        // <Link href={item?.menu_name === 'Accessories' ? `/category/accessories` : `/product/${menuItem?.slug}`} key={menuItem?.id}>
                                                        <Link href={`/product/${menuItem?.slug}`} key={menuItem?.id}>
                                                            <img src={`${leftHeaderData?.path[0]?.baseurl}${leftHeaderData?.path[0]?.product_url}/${menuItem?.image}`} alt="" className='w-full aspect-square object-cover object-center ' />
                                                            <h3 className='text-2xl mt-3'>{menuItem?.name}</h3>
                                                        </Link>
                                                    ))}
                                                </div>

                                            </div>
                                        </div>
                                    ))
                                )
                        )}
                    </motion.div>

                </motion.div>
            </AnimatePresence>
        </>
    )
}


const downArrow = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
)

export default Header