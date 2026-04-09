"use client"
import React, { useEffect, useState } from 'react'
import ProductSlider from "../../product/[slug]/ProductImageSlider";
import '../../../styles/product-detail.scss';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import { useSelector } from 'react-redux';
import { useMutation, useQuery } from '@tanstack/react-query';
import CardStackSlider from '@/components/animatedComp/CardStackSlider';
import { Button, Collapse, Tooltip } from 'antd';
import { useDropzone } from "react-dropzone";
import { type } from 'os';
import aniData from '@/public/coffee-loading.json'
import Lottie from 'react-lottie'
import { motion } from "framer-motion"
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import ProductQueryModal from '@/components/query/ProductQueryModal';
import { useUpdateCart } from '@/hooks/useUpdateCart';
import { useRouter } from 'next/navigation';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useBuyNow } from '@/hooks/useBuyNow';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { PinContainer } from '@/components/3d-pin';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import YoumayLikeProd from '../../product/[slug]/YoumayLikeProd';
import EssentialProduct from '../../product/[slug]/EssentialProduct';
import ProductCards from '../../product/[slug]/ProductCards';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

const { Panel } = Collapse;

// Slugs where you want hard-coded prices / quote behavior
const FORCE_QUOTE_SLUGS = [
    'ideal-d24-pro',
    'ideal-la-bella-black',
    'ideal-la-bella-white',
    'ideal-e61-elegante',
    'ideal-tech-brew-automatic',
    'barista-perfetto',
];

// Hard-coded prices (₹99 / ₹199) for these products
const HARD_CODED_PRICES = {
    'ideal-d24-pro': {
        price: '90,000',
    },
    'ideal-la-bella-black': {
        price: '2,40,000',
    },
    'ideal-la-bella-white': {
        price: '2,40,000',
    },
    'ideal-e61-elegante': {
        price: '6,00,000',
    },
    'ideal-tech-brew-automatic': {
        price: '1,50,000',
    },
    'barista-perfetto': {         
        price: '60,000',
    },
};

const PRODUCT_HIGHLIGHTS = [
  {
    title: "Dual Boiler System",
    description:
      "The dual boiler configuration allows independent control of brewing and steaming functions. This enables simultaneous espresso extraction and milk steaming without temperature drops, ensuring uninterrupted workflow and consistent results in high-volume operations.",
      image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765791441/1_wcazzx.jpg",
  },
  {
    title: "PID Temperature Control",
    description:
      "Integrated PID temperature control maintains precise thermal stability throughout the brewing process. By minimizing temperature fluctuations, it enhances flavor clarity, aroma, and crema consistency in every shot.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765791648/2_ffjrjf.jpg",
  },
  {
    title: "3-Hole Steam Wand",
    description:
      "A powerful 3-hole steam wand delivers strong and dry steam, making it easy to create smooth, silky microfoam. Ideal for preparing cappuccinos, lattes, and other milk-based beverages with professional-quality texture.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765967225/3_nnon8n.jpg",
  },
  {
    title: "Customisable Brewing Temperature (80°C – 110°C)",
    description:
      "The adjustable brewing temperature range allows fine-tuning of extraction parameters based on coffee bean origin and roast profile. This flexibility helps achieve a wide spectrum of flavors, from bright acidity to deep, chocolatey notes.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765791647/4_bzl48i.jpg",
  },
  {
    title: "Adjustable Pre-Infusion (0–30 seconds)",
    description:
      "Pre-infusion gently saturates the coffee puck before full-pressure extraction. This process improves extraction uniformity, reduces channeling, and enhances overall flavor balance and consistency.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765791647/5_rmoogc.jpg",
  },
  {
    title: "Brew & Steam Pressure Gauges",
    description:
      "Dedicated pressure gauges provide real-time visibility of brewing and steaming pressure. This allows operators to monitor performance closely and maintain consistent espresso quality and milk texture throughout service.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765967228/7_yfe6d6.jpg",
  },
  {
    title: "Versatile Installation Options",
    description:
      "The machine supports flexible installation with an internal water tank for countertop use, requiring minimal plumbing. It can also be connected directly to a water line or RO system for uninterrupted operation in commercial setups.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765967224/6_hyx9dn.jpg",
  },
  {
    title: "Stainless Steel Body with Premium Finish",
    description:
      "Constructed with a durable stainless steel body, the machine offers excellent resistance to corrosion and wear. The premium finish enhances durability while adding a refined, professional appearance to the coffee counter.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765791649/8_a2jskr.jpg",
  },
  {
    title: "Multifunctional Digital Control Panel",
    description:
      "An intuitive digital control panel provides easy access to brewing parameters, shot timing, and system diagnostics. This simplifies daily operation, improves efficiency, and supports consistent results across different users.",
    image: "https://res.cloudinary.com/dol9rupin/image/upload/v1765791650/9_hminn0.jpg",
  },
];

function ProductJsonLd({
    product,
}) {
    const jsonLd = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.name,
        "image": product.img,
        "description": product.description,
        "brand": {
            "@type": "Brand",
            "name": "Ideal Coffee Machines"
        },
        "sku": "aaaa",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "9.5",
            "ratingCount": "10"
        },
        ...(product.price && {
            offers: {
                "@type": "Offer",
                "priceCurrency": "INR",
                "price": product.price,
                "availability": "https://schema.org/InStock"
            }
        })
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd)
            }}
        />
    );
}


const customExpandIcon = ({ isActive }) =>
    isActive ? (
        <MinusOutlined className="text-2xl text-[#000]" />
    ) : (
        <PlusOutlined className="text-2xl text-[#000]" />
    );

function cleanHtml(htmlString) {
    // First, replace special HTML entities, including `!`
    const decodedString = htmlString
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&mdash;/g, '—')
        .replace(/&#33;/g, '!');  // decode `!`

    // Remove all HTML tags
    return decodedString.replace(/<[^>]*>/g, '');
}

const ProductPage = ({ slug }) => {
    const [wishlistStatus, setWishlistStatus] = useState({})
    const { loginData } = useSelector(state => state.auth);
    const { cartData } = useSelector(state => state.dynamicCart);
    const [bulkOrder, setBulkOrder] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAllDescriptionVisible, setIsAllDescriptionVisible] = useState(false)
    const [image, setImage] = useState(null);
    const [source, setSource] = useState(null)
    const [token, setToken] = useState('')
    const [customMessage, setCustomMessage] = useState('')

    useEffect(() => {
        if (window) {
            setToken(localStorage?.getItem('token'))
        }
    }, [])

    const { updateCartItems } = useUpdateCart()
    const { AddToCart } = useAddToCart();
    const { AddBuyNow } = useBuyNow();
    const handleBuyNowFun = (item, quantity) => {
        AddBuyNow(item, quantity)
    }

    const router = useRouter()

    const handleGoToCart = () => {
        router.push('/cart')
    }

    const showModal = (key) => {
        setBulkOrder(key)
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setCustomMessage('')
        setImage(null)
        setSource(null)
        setIsModalOpen(false);
        setBulkOrder('')
    };

    const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
        accept: { 'image/*': [] },
        onDrop: (acceptedFiles) => {
            const file = acceptedFiles[0];
            if (file.type.startsWith("image/")) {
                const reader = new FileReader();
                reader.onload = () => {
                    setImage(reader);
                };
                reader.readAsDataURL(file);
                setSource(file)
                setCustomMessage("Hi, I’ve uploaded my brand image and would like to customize this coffee machine. Please let me know the available options, design possibilities, and pricing. Looking forward to your response!")
                showModal("query")
            }
        },
    });

    const productDetailApi = (slug) => {
        const formData = new URLSearchParams();
        if (loginData?.id) {
            formData.append('user_id', loginData?.id)
        }
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/get-product-detail-second', headers, formData, slug)
    }

    const [enableApiCall, setEnableApiCall] = useState(false)

    const { data: productDetailData, status: productStatus, isPending: productIsLoading, isSuccess: productIsSuccess, isLoading } = useQuery({
        queryKey: ['productDetailData', slug],
        queryFn: () => productDetailApi(slug),
        retry: false,
        enabled: !!enableApiCall
    })

    useEffect(() => {
        if (localStorage?.getItem('token')) {
            if (loginData?.id) {
                setEnableApiCall(true)
            }
        } else {
            if (slug) {
                setEnableApiCall(true)
            }
        }
    }, [slug, loginData])

    const imageArray = productDetailData?.data?.productsingleimg1
        ? productDetailData.data.productsingleimg1.map((item) => ({
            id: item?.fld_id,
            ThumbSrc: productDetailData?.path?.[0]?.baseurl + productDetailData?.path?.[0]?.product_url + "/" + item?.file_200_x_200,
            originalSrc: productDetailData?.path?.[0]?.baseurl + productDetailData?.path?.[0]?.product_url + "/" + item?.file_1200_x_1200,
            type: "image"
        }))
        : [];

    const videoArray = productDetailData?.data?.youtube_poster1
        ? productDetailData.data.youtube_poster1.map((item) => ({
            id: item?.id,
            ThumbSrc: productDetailData?.path?.[0]?.baseurl + item?.image,
            originalSrc: item?.link,
            type: "video"
        }))
        : [];

    const productImageData = [...imageArray, ...videoArray];

    const items = [
        {
            key: '1',
            label: <h3 className='text-xl md:text-2xl lg:text-4xl'>Technical Specifications</h3>,
            children: <div className='w-full col-span-1 md:col-span-2 lg:columns-2 gap-4 space-y-8'>
                {productDetailData?.data && productDetailData?.data?.technical_specialities1?.map((item, i) => (
                    <div className='flex flex-col gap-2 break-inside-avoid' key={item?.id}>
                        <img
                            src={productDetailData?.path?.[0]?.baseurl + item?.image}
                            width="57" height="57"
                            className="object-contain"
                        />
                        <h6 className='text-brand-primary text-xl'>{item?.title}</h6>
                        {item?.description
                            && <div className='tech-sacs' dangerouslySetInnerHTML={{
                                __html: item?.description
                            }} />
                        }
                    </div>
                ))}

            </div>
        }
    ];

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: aniData,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice'
        }
    };

    const newFaqData = productIsSuccess ? productDetailData?.data?.product_faq1?.map((item) => {
        return {
            key: String(item?.id),
            label: item?.faq_title,
            children: cleanHtml(item?.faq_description)
        }
    }) : []

    const firstHalfFaqs = newFaqData?.slice(0, Math.ceil(newFaqData.length / 2));
    const secondHalfFaqs = newFaqData?.slice(Math.ceil(newFaqData.length / 2));

    const [containerHeight, setContainerHeight] = useState(100)

    const handleSetContainerHeight = (height) => {
        setContainerHeight((height > containerHeight) ? height : containerHeight)
    }

    // wish list section 

    const addWishlistApi = (formData) => {
        const headers = authHeader()
        return useApi('post', '/add-wishlist', headers, formData)
    }

    const wishList = useMutation({
        mutationFn: (formData) => {
            return addWishlistApi(formData)
        },
        onSuccess: (data) => {
            setWishlistStatus(data?.is_wishlist == 1 ? true : false)
            OpenNotificationWithIcon('success', data?.message, 3, "add_wish")
        },
        onError: () => {
            OpenNotificationWithIcon('error', 'Failed to update wishlist', 3, "add_wish")
        },
    })

    const handleWishlist = (product_id) => {
        if (!loginData?.id) {
            OpenNotificationWithIcon('error', 'Please log in to use the wishlist feature.', 3, "no_token");
            return;
        } else {
            const formData = new URLSearchParams();
            formData.append('product_id', product_id);
            wishList.mutate(formData)
        }

    }

    useEffect(() => {
        setWishlistStatus(productDetailData?.is_wishlist == 1 ? true : false);
    }, [productStatus, productDetailData])

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // ===== Hard-coded price handling (frontend only) =====
    const hardCodedPrice = HARD_CODED_PRICES[slug];
    const displayPrice = hardCodedPrice?.price ?? productDetailData?.data?.price;
    const displayComparePrice =
        hardCodedPrice?.compare_price ?? productDetailData?.data?.compare_price;
    // ====================================================

    return (
        <>
            {(productIsLoading || isLoading)
                ? <div
                    className='w-full h-screen top-[65px] bg-[#f8f3e6] flex items-center justify-center'
                >
                    <Lottie options={defaultOptions}
                        height={200}
                        width={200}
                    />
                </div>
                : productIsSuccess ? <>
                    <main className="">
                        <div className='mx-auto w-full'>
                            <section className='grid grid-cols-1 md:grid-cols-2 items-start md:border-b-[1.5px] md:border-gray-400 pt-[130px] md:pt-0'>
                                <div className='px-4 sm:px-10 pb-8 md:hidden flex justify-between '>
                                    <h1 className='main-heading mid font-bold '>
                                        {productDetailData?.data?.product_name}
                                    </h1>
                                    <Tooltip title={wishlistStatus == true ? "Remove from wishlist" : "Add to Wishlist"}>
                                        <span>
                                            <svg xmlns="http://www.w3.org/2000/svg" onClick={() => handleWishlist(productDetailData?.data?.id)} fill={wishlistStatus == true ? "red" : "none"} viewBox="0 0 24 24" strokeWidth={wishlistStatus == true ? "0" : "1.5"} stroke="currentColor" className="size-6">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                            </svg>
                                        </span>
                                    </Tooltip>
                                </div>
                                <div className='md:sticky md:top-[130px] w-full z-50 aspect-[1.21] md:aspect-auto md:h-[calc(100vh-130px)] px-4 sm:px-10 '>
                                    <div className='h-full pb-3 md:pb-8'>
                                        <ProductSlider imageArray={productImageData} />
                                    </div>
                                    <div className='flex z-[60] gap-3 md:gap-7 fixed md:absolute w-full bottom-0 right-0 md:-right-full bg-white px-4 md:px-10 py-3 md:py-6 border-t-[1.5px] md:border-l-[1.5px] border-gray-400 '>
                                        {
  (productDetailData?.data?.payment_quote === 1 || FORCE_QUOTE_SLUGS.includes(slug)) ? (
    <button
      className="bg-[#b87333] w-full text-white py-2.5 px-8 text-base rounded-md hover:bg-[#a8672f] transition duration-300"
      onClick={() => showModal("query")}
    >
      Get Quotes
    </button>
  ) : (
    <>
      {token
        ? (productDetailData?.data?.cart1.length > 0)
          ? <>
              <div className="action-buttons">
                <Tooltip title="Quantity">
                  <Button size='large'>
                    <MinusOutlined
                      disabled={productDetailData?.data?.stock_quantity <= 0}
                      onClick={() => updateCartItems(productDetailData?.data, 'minus', "detail")}
                    />
                    {token
                      ? productDetailData?.data?.cart1[0]?.quantity
                      : cartData?.find((item) => item?.id === productDetailData?.data?.id)?.quantity}
                    <PlusOutlined
                      disabled={productDetailData?.data?.stock_quantity <= 0}
                      onClick={() => updateCartItems(productDetailData?.data, 'plus', "detail")}
                    />
                  </Button>
                </Tooltip>
              </div>

              <button
                onClick={() => handleGoToCart(productDetailData?.data)}
                className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300 w-full"
              >
                Go to Cart
              </button>
            </>
          : <button
              disabled={productDetailData?.data?.stock_quantity <= 0}
              onClick={() =>
                AddToCart(
                  productDetailData?.data,
                  productDetailData?.path?.[0]?.baseurl + productDetailData?.path?.[0]?.product_url + "/",
                  1,
                  'detail'
                )
              }
              className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300 w-full"
            >
              Add to Cart
            </button>
        : cartData?.find((item) => item?.id === productDetailData?.data?.id)?.quantity > 0
          ? <>
              <div className="action-buttons">
                <Tooltip title="Quantity">
                  <Button size='large'>
                    <MinusOutlined
                      disabled={productDetailData?.data?.stock_quantity <= 0}
                      onClick={() => updateCartItems(productDetailData?.data, 'minus', "detail")}
                    />
                    {token
                      ? productDetailData?.data?.cart1[0]?.quantity
                      : cartData?.find((item) => item?.id === productDetailData?.data?.id)?.quantity}
                    <PlusOutlined
                      disabled={productDetailData?.data?.stock_quantity <= 0}
                      onClick={() => updateCartItems(productDetailData?.data, 'plus', "detail")}
                    />
                  </Button>
                </Tooltip>
              </div>

              <button
                onClick={() => handleGoToCart(productDetailData?.data)}
                className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300 w-full"
              >
                Go to Cart
              </button>
            </>
          : <button
              disabled={productDetailData?.data?.stock_quantity <= 0}
              onClick={() =>
                AddToCart(
                  productDetailData?.data,
                  productDetailData?.path?.[0]?.baseurl + productDetailData?.path?.[0]?.product_url + "/",
                  1,
                  "detail"
                )
              }
              className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300 w-full"
            >
              Add to Cart
            </button>
      }

      <button
        disabled={productDetailData?.data?.stock_quantity <= 0}
        className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300 w-full"
        onClick={() => {
          handleBuyNowFun(
            productDetailData?.data,
            productDetailData?.data?.cart1[0]?.quantity
          );
          sessionStorage.setItem('buyNow', productDetailData?.data?.cart1[0]?.quantity);
        }}
      >
        Buy Now
      </button>
    </>
  )
}
{/* <div className='flex z-[60] gap-3 md:gap-7 fixed md:absolute w-full bottom-0 right-0 md:-right-full bg-white px-4 md:px-10 py-3 md:py-6 border-t-[1.5px] md:border-l-[1.5px] border-gray-400 '>
  {
    productDetailData?.data?.payment_quote === 1 ?
      <button className="bg-[#b87333] w-full text-white py-2.5 px-8 text-base rounded-md hover:bg-[#a8672f] transition duration-300"
        onClick={() => showModal("query")}
      >
        Get Quotes
      </button>
      :
      <>
        {token
          ? (productDetailData?.data?.cart1.length > 0)
            ? <>
            </>
            : <button ...>Add to Cart</button>
          : cartData?.find((item) => item?.id === productDetailData?.data?.id)?.quantity > 0
            ? <>
            </>
            : <button ...>Add to Cart</button>
        }

        <button ...>Buy Now</button>
      </>
  }
</div> */}

                                    </div>
                                </div>
                                <div className='relative z-10 px-4 sm:px-10 md:border-l-[1.5px] border-gray-400 pt-0 md:pt-[130px] pb-10 md:pb-28 md:min-h-screen'>
                                    <div className='absolute top-[120px] right-6 z-30 hidden md:block'>
                                        <Tooltip title={wishlistStatus == true ? "Remove from wishlist" : "Add to Wishlist"}>
                                            <span>
                                                <svg xmlns="http://www.w3.org/2000/svg" onClick={() => handleWishlist(productDetailData?.data?.id)} fill={wishlistStatus == true ? "red" : "none"} viewBox="0 0 24 24" strokeWidth={wishlistStatus == true ? "0" : "1.5"} stroke="currentColor" className="size-6">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                                </svg>
                                            </span>
                                        </Tooltip>
                                    </div>

                                    <h1 className='main-heading mid font-bold hidden md:block'>
                                        {productDetailData?.data?.product_name}
                                    </h1>

                                    {(productDetailData?.data?.payment_quote != '1') && productDetailData?.data?.stock_quantity <= 0 &&
                                        <p className='text-sm md:text-base lg:text-lg text-red-500 mt-2'>Product is out of stock</p>
                                    }

                                    {/* PRICE BLOCK with hard-coded prices */}
                                    {/* {(productDetailData?.data?.payment_quote != '1' || FORCE_QUOTE_SLUGS.includes(slug)) && (
                                        <h5 className='text-xl md:text-2xl lg:text-3xl mt-8 text-brand-primary'>
                                            ₹ {displayPrice}{' '}
                                            {displayComparePrice && (
                                                <strike className="text-gray-500 text-base">
                                                    ₹ {displayComparePrice}
                                                </strike>
                                            )}
                                        </h5>
                                    )} */}

                                    {/* {productDetailData?.data?.description
                                        && <p className='text-lg mt-5'>
                                            {cleanHtml(productDetailData?.data?.description).slice(
                                                0,
                                                isAllDescriptionVisible
                                                    ? cleanHtml(productDetailData?.data?.description)?.length
                                                    : 250
                                            )}
                                            {cleanHtml(productDetailData?.data?.description)?.length > 250 && (
                                                <span
                                                    className='text-brand-primary underline cursor-pointer block italic text-base'
                                                    onClick={() => setIsAllDescriptionVisible(!isAllDescriptionVisible)}
                                                >
                                                    See {isAllDescriptionVisible ? "Less" : "More"}
                                                </span>
                                            )}
                                        </p>
                                    } */}

                                    {productDetailData?.data?.features1 &&
                                     productDetailData?.data?.features1?.length > 0 && (
                                      <div className="mt-8">
                                        <EssentialProduct
                                          data={productDetailData?.data?.features1.slice(0, 4)}
                                          path={productDetailData?.path?.[0]?.features_image_path}
                                        />
                                      </div>
                                    )}


                                    {/* {productDetailData?.data?.make_ideal_diff1 && productDetailData?.data?.make_ideal_diff1?.length !== 0 &&
                                        <div className='mt-8'>
                                            <h4 className='mb-7 text-2xl md:text-3xl lg:text-4xl'>What Makes Ideal Different</h4>
                                            <ProductCards data={[...productDetailData?.data?.make_ideal_diff1]} path={productDetailData?.path?.[0]?.diff_brands_path} />
                                        </div>
                                    } */}

                                    {/* {productDetailData?.data?.technical_specialities1 &&
                                        productDetailData?.data?.technical_specialities1?.length > 0 && (
                                            <section className="mt-12 lg:mt-14 overflow-hidden">
                                                <h4 className='mb-7 text-2xl md:text-3xl lg:text-4xl'>
                                                    Technical Specifications
                                                </h4>
                                                <div className="w-full col-span-1 md:col-span-2 lg:columns-2 gap-4 space-y-10">
                                                    {productDetailData?.data?.technical_specialities1?.map((item, i) => (
                                                        <div className="flex flex-col gap-2 break-inside-avoid" key={item?.id}>
                                                            <img
                                                                src={productDetailData?.path?.[0]?.baseurl + item?.image}
                                                                width="57"
                                                                height="57"
                                                                className="object-contain"
                                                                alt={item?.title}
                                                            />
                                                            <h6 className="text-brand-primary text-xl">{item?.title}</h6>
                                                            {item?.description && (
                                                                <div
                                                                    className="tech-sacs"
                                                                    dangerouslySetInnerHTML={{ __html: item?.description }}
                                                                />
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>
                                        )
                                    } */}
                                </div>
                            </section>

                            {productDetailData?.data?.is_allow_brand_customize == '1' &&
                                <section className='grid gird-cols-1 md:grid-cols-2 gap-12 px-4 md:px-8 mt-12 lg:mt-20 items-start mb-10'>
                                    <img
                                        src='/images/productdeatail-new/brand-custimization.png'
                                        className='w-full h-auto'
                                    />
                                    <div className='flex flex-col justify-between h-full'>
                                        <div>
                                            <h3 className='text-xl md:text-2xl lg:text-4xl mb-8 text-brand-primary'>Your Brand, Your Brew, Our Machine</h3>
                                            <p className='text-gray-400 text-sm md:text-base lg:text-lg'>Your brand is more than just a logo—it's an experience, a feeling, a story. At Ideal Coffee Machines, our Brand Customisation Service allows you to turn our premium coffee machines into an extension of your brand's identity. The process is simple: send us your logo, and we’ll craft a coffee machine that’s as unique as your brand story. The crema on top is, we make your logo shine while preserving the sleek design and high functionality our machines are known for. Let your coffee tell your story!</p>
                                        </div>
                                        <div>
                                            <div className="flex flex-col items-center justify-center w-full mx-auto rounded-xl">
                                                {image ? (
                                                    <div className="relative p-4 border-2 border-dashed border-brand-primary rounded-lg w-full flex justify-center">
                                                        <img src={image?.result} alt="Uploaded" className="w-full max-w-64 object-cover rounded-lg" />
                                                        <button
                                                            className="absolute -top-4 -right-4 bg-red-500 text-white p-1 rounded-full"
                                                            onClick={() => setImage(null)}
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div
                                                        {...getRootProps()}
                                                        className={`w-full h-60 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer p-4 transition-all ${isDragActive ? "border-brand-primary bg-brand-primary-light" : "border-gray-500"}`}
                                                    >
                                                        <input {...getInputProps()} />
                                                        <svg width="94" height="94" viewBox="0 0 94 94" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <g clipPath="url(#clip0_979_3558)">
                                                                <path d="M75.5387 40.3064C74.6008 25.7832 64.5013 11.7783 45.9783 11.7783C29.0367 11.7783 15.972 24.3708 15.2801 41.1762C6.01091 44.0602 0.950195 53.9795 0.950195 61.1994C0.950195 72.3158 10.1886 82.0661 20.7186 82.0661H34.9958C35.2871 82.0661 35.5664 81.9504 35.7724 81.7444C35.9784 81.5384 36.0941 81.2591 36.0941 80.9678C36.0941 80.6765 35.9784 80.3972 35.7724 80.1912C35.5664 79.9853 35.2871 79.8696 34.9958 79.8696H20.7186C11.3572 79.8696 3.14669 71.1451 3.14669 61.1994C3.14669 54.4979 9.02011 42.5292 20.7186 42.5292H24.0134C24.3046 42.5292 24.584 42.4135 24.7899 42.2075C24.9959 42.0016 25.1116 41.7222 25.1116 41.431C25.1116 41.1397 24.9959 40.8603 24.7899 40.6544C24.584 40.4484 24.3046 40.3327 24.0134 40.3327H20.7186C19.6006 40.3327 18.5441 40.4579 17.5139 40.638C18.375 27.481 28.3756 13.9748 45.9783 13.9748C64.8418 13.9748 73.4344 28.777 73.4344 42.5292V45.8239C73.4344 46.1152 73.5501 46.3946 73.7561 46.6005C73.9621 46.8065 74.2414 46.9222 74.5327 46.9222C74.8239 46.9222 75.1033 46.8065 75.3093 46.6005C75.5152 46.3946 75.6309 46.1152 75.6309 45.8239V42.5094C82.2621 43.2365 91.0064 50.3531 91.0064 61.1994C91.0064 69.6032 82.8991 79.8696 73.4344 79.8696H56.9607C49.8485 79.8696 47.0765 77.0976 47.0765 69.9854V39.8561L56.0338 48.7958C56.135 48.9008 56.2561 48.9847 56.39 49.0424C56.5239 49.1001 56.6679 49.1306 56.8137 49.1321C56.9596 49.1336 57.1042 49.106 57.2393 49.051C57.3743 48.9959 57.497 48.9145 57.6003 48.8116C57.7035 48.7086 57.7853 48.5861 57.8407 48.4512C57.8961 48.3163 57.9241 48.1718 57.923 48.026C57.922 47.8801 57.8919 47.736 57.8345 47.6019C57.7772 47.4678 57.6937 47.3465 57.5889 47.2451L47.7904 37.4663C46.4857 36.166 45.4731 36.166 44.1706 37.4663L34.372 47.2451C34.172 47.4522 34.0613 47.7296 34.0638 48.0176C34.0663 48.3055 34.1818 48.581 34.3854 48.7846C34.589 48.9882 34.8645 49.1037 35.1524 49.1062C35.4404 49.1087 35.7178 48.9981 35.9249 48.798L44.88 39.8561V69.9854C44.88 78.3408 48.6053 82.0661 56.9607 82.0661H73.4344C84.0808 82.0661 93.2029 70.5916 93.2029 61.1994C93.2029 49.8501 83.9271 40.9741 75.5387 40.3064Z" fill="#B87333" />
                                                            </g>
                                                            <defs>
                                                                <clipPath id="clip0_979_3558">
                                                                    <rect width="92.2527" height="92.2527" fill="white" transform="translate(0.950195 0.795898)" />
                                                                </clipPath>
                                                            </defs>
                                                        </svg>
                                                        <p className="text-gray-600">Drag & drop an image here, or click to select</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            }

                             {/* ALTERNATING FEATURE SECTIONS */}
                            {/* ---------------------------- */}
                            <section className="px-4 sm:px-10 mt-20 lg:mt-28">
                            
                              {/* MAIN HEADING */}
                              <h2 className="main-heading mid text-center mb-4">
                                Precision Meets Perfection
                              </h2>
                              <p className="text-gray-600 text-base md:text-lg leading-relaxed text-center max-w-xl mx-auto mb-16">
                                Built for professional coffee setups, this espresso machine delivers reliable performance and consistent results during high-volume service.
                              </p>

                              <div className="space-y-20">
                                {PRODUCT_HIGHLIGHTS.map((item, index) => {
                                  const isReverse = index % 2 !== 0;
                            
                                  return (
                                    <div
                                      key={index}
                                      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                                        isReverse ? "lg:flex-row-reverse" : ""
                                      }`}
                                    >
                                      {/* TEXT */}
                                      <div className={`${isReverse ? "lg:order-2" : ""}`}>
                                        <h3 className="text-2xl md:text-3xl lg:text-4xl mb-4">
                                          {item.title}
                                        </h3>
                                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                          {item.description}
                                        </p>
                                      </div>
                            
                                      {/* IMAGE */}
                                      <div className={`${isReverse ? "lg:order-1" : ""}`}>
                                        <img
                                          src={item.image}
                                          alt={item.title}
                                          className="w-full h-auto object-contain rounded-lg"
                                        />
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </section>

                            {/* TECHNICAL SPECIFICATIONS – FULL WIDTH */}
                            <section className="px-4 sm:px-10 mt-16 lg:mt-24 w-full border-t-2 border-b-2 border-gray-300 pt-12 pb-12">
                            
                              {/* SECTION HEADING */}
                              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-10">
                                Technical Specifications
                              </h2>
                            
                              {/* CONTENT */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full">
                            
                                {/* LEFT COLUMN */}
                                <div className="space-y-8">
                                  <div>
                                    <h4 className="text-[#B87333] font-semibold mb-2">
                                      Boiler System
                                    </h4>
                                    <ul className="space-y-1 text-gray-700">
                                      <li>• Number of Boilers: 3</li>
                                      <li>• Boiler Capacity: 9L + 550ml + 550ml</li>
                                      <li>• Boiler Material: Stainless Steel with Powder Coating</li>
                                    </ul>
                                  </div>
                            
                                  <div>
                                    <h4 className="text-[#B87333] font-semibold mb-2">
                                      Power & Voltage
                                    </h4>
                                    <ul className="space-y-1 text-gray-700">
                                      <li>• Power: 4200W</li>
                                      <li>• Voltage: 220V</li>
                                      <li>• Frequency: 50Hz</li>
                                    </ul>
                                  </div>
                                </div>
                            
                                {/* RIGHT COLUMN */}
                                <div className="space-y-8">
                                  <div>
                                    <h4 className="text-[#B87333] font-semibold mb-2">
                                      Body & Build
                                    </h4>
                                    <ul className="space-y-1 text-gray-700">
                                      <li>• Body Type: Metal</li>
                                      <li>• Mirror Finish Stainless Steel</li>
                                    </ul>
                                  </div>
                            
                                  <div>
                                    <h4 className="text-[#B87333] font-semibold mb-2">
                                      Dimensions & Weight
                                    </h4>
                                    <ul className="space-y-1 text-gray-700">
                                      <li>• Dimensions: 76 × 56.8 × 40 cm</li>
                                      <li>• Weight: 53 Kg</li>
                                    </ul>
                                  </div>
                                </div>
                            
                              </div>
                            </section>

                            {productDetailData?.data?.icm_blog_products &&
                                productDetailData?.data?.icm_blog_products?.length > 0 && (
                                    <>
                                        <h3 className="main-heading mid pt-10 lg:pt-20 px-4 md:px-8">
                                            Related Blogs
                                        </h3>

                                        <div className="w-full px-4 md:px-8 mt-6 lg:mt-10">
                                            <Swiper
                                                spaceBetween={20}
                                                breakpoints={{
                                                    320: { slidesPerView: 1 },
                                                    640: { slidesPerView: 2 },
                                                    1024: { slidesPerView: 3 },
                                                }}
                                                pagination={{ clickable: true }}
                                                modules={[Pagination]}
                                                className="related-blogs-slider"
                                            >
                                                {productDetailData?.data?.icm_blog_products?.map((blog, i) => (
                                                    <SwiperSlide key={i}>
                                                        <PinContainer
                                                            key={blog?.id}
                                                            title="Read more"
                                                            href={`/our-blogs/${blog?.icm_blog?.slug}`}
                                                        >
                                                            <div className="w-full flex flex-col bg-white shadow-lg rounded-xl overflow-hidden">
                                                                <img
                                                                    className="aspect-[1.5] w-full object-cover"
                                                                    src={`${productDetailData?.path?.[0]?.blog_path}${blog?.icm_blog?.image}`}
                                                                    alt={blog?.icm_blog?.title}
                                                                />
                                                                <div className="p-5">
                                                                    <h3 className="text-xl sm:text-xl lg:text-2xl pb-3">
                                                                        {blog?.icm_blog?.title}
                                                                    </h3>
                                                                    <div className="text-[#756a5d] text-base sm:text-lg">
                                                                        Date: {formatDate(blog?.icm_blog?.created_at)}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </PinContainer>
                                                    </SwiperSlide>
                                                ))}
                                            </Swiper>
                                        </div>
                                    </>
                                )}
                        </div>

                        {productDetailData?.data?.product_faq1 && productDetailData?.data?.product_faq1?.length > 0 &&
                            <div className='bg-[#FFF8F0] px-5 py-5 md:px-10 md:py-10 xl:px-20 xl:py-[60px] mt-12 lg:mt-14'>
                                <TextAnimate once={true} animation="blurInUp" by="character" as="h2" className='main-heading mid mb-8 text-center'>
                                    FAQ’s!
                                </TextAnimate>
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
                            </div>
                        }
                    </main>

                    <ProductQueryModal
                      bulkOrder={bulkOrder}
                      productId={productDetailData?.data?.id}
                      handleCancel={handleCancel}
                      isModalOpen={isModalOpen}
                      setIsModalOpen={setIsModalOpen}
                      productName={productDetailData?.data?.product_name}
                      image={image}
                      message={customMessage}
                      file={acceptedFiles[0]}
                    />

                    <ProductJsonLd product={{
                        name: productDetailData?.data?.product_name,
                        img: `${productDetailData?.path[0]?.baseurl + productDetailData?.path[0]?.product_url}/${productDetailData?.data?.productsingleimg1[0]?.product_img}`,
                        description: cleanHtml(productDetailData?.data?.description),
                        price: displayPrice,
                    }} />
                     {/* GLOBAL OVERRIDE FOR HEADER */}
                     {/* GLOBAL OVERRIDE FOR HEADER */}
                     {/* GLOBAL OVERRIDE FOR HEADER */}
                    <style jsx global>{`
                      .bg-transparent {
                        background-color: #333 !important;
                      }
                    `}</style>
                     {/* GLOBAL OVERRIDE FOR HEADER */}
                     {/* GLOBAL OVERRIDE FOR HEADER */}
                     {/* GLOBAL OVERRIDE FOR HEADER */}
                    
                </>
                    : <div className='h-screen flex items-center justify-center'>
                        <h1 className="text-4xl font-bold text-red-600">Something went wrong!</h1>
                    </div>
            }
        </>
    )
}

export default ProductPage
