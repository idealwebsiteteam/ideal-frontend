import Link from "next/link"


const Custom404 = () => {
    return (
        <section className="bg-[url(/images/404/1.jpg)] bg-cover bg-center bg-no-repeat h-screen ">
            <div className="py-8 px-4 mx-auto lg:py-16 lg:px-6 flex flex-col justify-center h-full bg-black bg-opacity-35">
                <div className="mx-auto max-w-screen-sm text-center">
                    <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-white">404</h1>
                    <p className="mb-4 text-3xl tracking-tight font-bold text-white md:text-4xl">Something's missing.</p>
                    <p className="mb-4 text-lg font-light text-white text-opacity-70">Sorry, we can't find that page. You'll find lots to explore on the home page. </p>
                    <Link href="/" className="inline-flex text-white bg-primary-600 hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center my-4">Back to Homepage</Link>
                </div>
            </div>
        </section>
    )
}

export default Custom404