import Button from '../../components/Button';
import banner from '../../assets/img/nu_bulldogex_banner.jpg';

const HomePage = () => {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="relative min-h-[28rem] overflow-hidden border-y-2 border-[#FF9D00] bg-zinc-900 px-4 py-10 sm:px-6 lg:px-8">
                <img
                    src={banner}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-zinc-900/45" />

                <div className="relative z-10 flex min-h-[22rem] items-start justify-end text-right sm:min-h-[24rem]">
                    <div className="max-w-xl">
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-200">
                            Campus Marketplace
                        </p>
                        <h1 className="text-3xl font-bold leading-tight text-zinc-50 sm:text-4xl">
                            Welcome to BulldogEx Shop
                        </h1>
                        <p className="mt-4 text-sm leading-7 text-zinc-100 sm:text-base">
                            Explore campus uniforms, student essentials, and school merch in one
                            quick storefront.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-end gap-3">
                            <Button to="/products">
                                Shop Now
                            </Button>
                            <Button to="/about" variant="primary">
                                About Store
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-10 flex flex-col items-center text-center sm:items-start sm:text-left">
                    <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
                        Store Overview
                    </p>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
                        Quick shopping blocks
                    </h2>
                    <div className="mt-4 h-1.5 w-12 rounded-full bg-[#001F3F]" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">08</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Products
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">06</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Categories
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">24</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Orders
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">03</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Pickup Slots
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-white px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-10 flex flex-col items-center text-center sm:items-start sm:text-left">
                    <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
                        Shop Sections
                    </p>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
                        Explore our collections
                    </h2>
                    <div className="mt-4 h-1.5 w-12 rounded-full bg-[#001F3F]" />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <article className="rounded-3xl border-2 border-[#001F3F] bg-white p-4">
                        <img src="https://chrissports.com/cdn/shop/files/STICKERLONGNU_800x.jpg?v=1715795495" alt="" />
                        <h3 className="mt-4 text-lg font-semibold text-zinc-900">UAAP Essentials</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Bags, tumblers, lanyards, and items used every UAAP game day.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">View Products</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-[#001F3F] bg-white p-4">
                        <img src="https://chrissports.com/cdn/shop/files/JACKETNU1_360x.jpg?v=1730775856" alt="" />
                        <h3 className="mt-4 text-lg font-semibold text-zinc-900">Campus Apparel</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Campus uniforms, statement shirts, and comfortable layers for class and campus life.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">Shop Apparel</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-[#001F3F] bg-white p-4">
                        <img src="https://chrissports.com/cdn/shop/files/NU1_1_800x.jpg?v=1715796828" alt="" />
                        <h3 className="mt-4 text-lg font-semibold text-zinc-900">Campus Accessories</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Comfortable accessories for class days, and weekends.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">
                            View Accessories
                        </Button>
                    </article>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
