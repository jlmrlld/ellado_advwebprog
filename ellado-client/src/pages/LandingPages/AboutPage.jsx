import Button from '../../components/Button';
import logo from '../../assets/img/nubdexchange_logo.png';

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6 antialiased">
      <section className="bg-[#FF9D00] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-2 lg:items-center">
          <img 
            src={logo} 
            alt="BulldogEx" 
            className="h-64 w-64 rounded-full bg-white object-contain justify-self-center shadow-2xl border-4 border-white" 
          />

          <div>
            <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.3em] text-zinc-900/60">
              About Store
            </p>
            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.1] text-zinc-900 sm:text-5xl">
              A campus shop focused on useful products and simple ordering.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-800 font-medium">
              BulldogEx Shop keeps the low-fidelity layout system while presenting clear
              product categories, quick actions, and straightforward store information.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/" className="bg-white text-zinc-900 border-2 border-zinc-900 px-8 py-3 rounded-full hover:bg-zinc-50 transition-all">
                Back Home
              </Button>
              <Button to="/products" className="bg-white text-zinc-900 border-2 border-zinc-900 px-8 py-3 rounded-full hover:bg-zinc-50 transition-all">
                Open Products
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col items-center text-center sm:items-start sm:text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
                  Store Overview
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
                  Quick shopping blocks
              </h2>
              <div className="mt-4 h-1.5 w-12 rounded-full bg-[#001F3F]" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Items', val: '08' },
              { label: 'Categories', val: '06' },
              { label: 'Pickup Slots', val: '03' },
              { label: 'Orders', val: '24' }
            ].map((stat, i) => (
              <div key={i} className="rounded-3xl border-2 border-zinc-900 bg-white p-8 hover:shadow-lg transition-shadow">
                <p className="text-4xl font-extrabold text-[#FF9D00]">{stat.val}</p>
                <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="mb-10 flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF9D00]">
                Store Flow
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
                Stacked Shopping
            </h2>
            <div className="mt-4 h-1.5 w-12 rounded-full bg-[#001F3F]" />

            <div className="mt-8 space-y-4">
              {[
                { title: 'Curated Catalog', desc: 'Products are grouped by daily need so shoppers can scan faster.' },
                { title: 'Simple Checkout', desc: 'Product pages keep price, stock, and action buttons easy to find.' },
                { title: 'Pickup Ready', desc: 'Store information stays direct for students who need quick order updates.' }
              ].map((article, index) => (
                <article key={index} className="rounded-3xl border-2 border-zinc-900 bg-white p-6 shadow-sm hover:translate-x-1 transition-transform">
                  <h3 className="text-xl font-bold text-zinc-900">{article.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {article.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-white p-8 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-500">
                Category Grid
              </p>
              <div className="mt-6 grid gap-4 grid-cols-2">
                {[
                  "https://varsitylifestyleco.com/cdn/shop/files/NU_1_3f436c59-5a59-464c-a0f1-16aee5b27f00.jpg?v=1772768368&width=533",
                  "https://chrissports.com/cdn/shop/files/STICKERLONGNU_800x.jpg?v=1715795495",
                  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtmd0WptuGPnsqRl4mX_4ybUJVo6R9XTVa5A&s",
                  "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/1d98176f0a0c46d39fdd8fbd2e030af3~tplv-o3syd03w52-crop-webp:1200:1200.webp?dr=15592&t=555f072d&ps=933b5bde&shp=8dbd94bf&shcp=e1be8f53&idc=my&from=2378011839"
                ].map((img, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-zinc-200 border-2 border-zinc-100 group">
                    <img 
                      src={img} 
                      alt="category preview" 
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                ))}
              </div>
            </div>
            <Button to="/products" className="mt-8 bg-[#FF9D00] text-zinc-900 font-bold py-4 rounded-2xl hover:brightness-105">
              View Products
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;