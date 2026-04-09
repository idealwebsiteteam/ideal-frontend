'use client'
import '@/app/styles/footer.scss'
import FooterDemo from './footerDemo';
import { useSelector } from 'react-redux';
import { redirect, useRouter } from 'next/navigation';
import Link from 'next/link';
function Footer() {
    const { menuData } = useSelector(state => state.dynamicMenu)
    const router = useRouter()

    // simplify menu Data
    const filterProductData = menuData?.filter(item => [12, 13, 14].includes(item?.id))
    const filterInfo = menuData?.filter(item => [15, 16].includes(item?.id))

    return (
        <>

            <FooterDemo />
            {/* <button onClick={() => router.replace('/order-success')}>
                order-success
            </button> */}
            {/* <a href='/order-success'>
            order-success
            </a>
            <a href='/order-failed'>
            order-f
            </a>
            <a href='/order-cancelled'>
            order-c
            </a> */}
            {/* <footer className="grid relative grid-cols-12 overflow-hidden gap-y-20 sm:gap-x-10 justify-between items-stretch p-[7vw] lg:p-16 bg-neutral-900 max-md:px-5">
                <div className="col-span-12 lg:col-span-4 flex flex-col justify-between gap-12 h-full grow">
                    <div className="flex flex-col items-start">
                        <img
                            loading="lazy"
                            src="/images/logo-light.png"
                            className="object-contain max-w-full w-[121px]"
                        />
                        <div className="flex flex-col mt-8 w-full  max-w-[420px]">
                            <div className="text-base leading-6 text-gray-400">
                                Since 1954, Ideal International Industries has been a leader in the coffee industry, known for its advanced coffee machines and innovative "bean-to-cup" technology. With over 50 years of knowledge and expertise, we offer premium coffee machines, grinders, and accessories backed by exceptional Italian technology. Our professionals are dedicated to giving you round-the-clock support throughout your journey with us.
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-10 justify-between items-end w-full max-md:mt-10 max-md:max-w-full">
                        <div className="flex gap-2.5 items-center">
                            <Link href="https://www.instagram.com/idealcoffeemachines/" target='_blank'>
                                <img src='/images/footer/insta.png' className='w-40 ' />
                            </Link>
                            <Link href="https://www.facebook.com/idealkitchenappliances/" target='_blank'>
                                <img src='/images/footer/facebook.png' className='w-40 ' />
                            </Link>
                        </div>
                        <div className="text-xs leading-4 text-gray-400">
                            © {new Date().getFullYear()} — Copyright
                            <br />
                            All Rights reserved
                            <br />
                            <span className='text-base'>
                                Powered by <Link target='_blank' href="https://growthgrids.com/" className='text-[#cd1f7c] hover:underline'>Growth Grids</Link>
                            </span>
                        </div>
                    </div>
                </div>
                <div className='pointer-events-none absolute bottom-0 left-1/2 w-full -translate-x-1/2 lg:translate-x-0 lg:col-span-3 xl:col-span-4 lg:static'>
                    <img className='invert opacity-[8%] left-1/2 -translate-x-1/2 absolute -bottom-[18%] ' src="https://cdn-icons-png.flaticon.com/512/751/751621.png" alt="" />
                </div>
                <div className="col-span-12 lg:col-span-5 xl:col-span-4 flex flex-col">
                    <div className="flex gap-10">
                        <div>
                            <h5 className='text-xl text-white mb-3.5'>Products</h5>
                            <div className="flex flex-col gap-3 items-start text-base leading-snug text-gray-400 whitespace-nowrap flex-wrap">
                                <Link href="/commercial-coffee-machines">Coffee Machine</Link>
                                <Link href="/category/blenders">Blenders</Link>
                                <Link href="/category/grinder">Grinders</Link>
                                <Link href="/category/accessories">Accessories</Link>
                            </div>
                        </div>
                        <div>
                            <h5 className='text-xl text-white mb-3.5'>Support</h5>
                            <div className="flex flex-col gap-3 items-start text-base leading-snug text-gray-400 whitespace-nowrap flex-wrap">
                                <Link href="/services">Services</Link>
                                <Link href="#">Capsule Recycle</Link>
                                <Link href="/terms-and-conditions">Terms & Conditions</Link>
                                <Link href="/privacy-policy">Privacy Policy</Link>
                            </div>
                        </div>
                    </div>
                    <xiv className="flex flex-col gap-10 justify-between mt-20 max-md:mt-10">
                        <div className="flex gap-8 flex-col sm:flex-row w-full justify-between">
                            <div className="flex flex-col self-start">
                                <div className="text-xl font-medium tracking-normal leading-none text-white">
                                    Head Office
                                </div>
                                <div className="mt-4 text-sm leading-6 text-gray-400">
                                    Via Meravigli, 2, <br />
                                    20123 Milano I, Italy
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <div className="text-xl font-medium tracking-normal leading-none text-white">
                                    Registered Office
                                </div>
                                <div className="mt-4 text-sm leading-6 text-gray-400">
                                  

                                    Anand bhawan, D 193, Kanti Chandra Rd, <br />
                                    opp. pareek college, Kanti Nagar, <br />
                                    Sindhi Camp, Jaipur, Rajasthan <br />
                                    302016
                                </div>
                                <div className="mt-4 text-sm leading-6 text-gray-400">
                                 

                                    Via Meravigli, 2, <br />
                                    20123 Milano I, Italy
                                </div>
                            </div>

                        </div>
                        <div className='flex h-full flex-col justify-between'>
                            <div className="flex flex-col">
                                <div className="text-xl font-medium tracking-normal leading-none text-white">
                                    Contact Us
                                </div>
                                <div className="flex flex-col mt-4 text-sm leading-relaxed text-gray-400">
                                    <div>
                                        <a href="tel:+919694066660">+91-9694066660</a>
                                    </div>
                                    <div>
                                        <a href="tel:+918955649723">+91-8955649723</a>
                                    </div>
                                    <div>
                                        <a href="mailto:Hello@idealcoffeemachines.com">Hello@idealcoffeemachines.com</a>
                                    </div>
                                    <div>
                                        <a href="mailto:sales@idealcoffeemachines.com">sales@idealcoffeemachines.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </xiv>
                </div>
            </footer> */}


        </>
    )
}

export default Footer