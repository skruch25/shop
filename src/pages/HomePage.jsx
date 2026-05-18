import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiMail } from 'react-icons/fi'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { brandAssets, heroStats, products, reviews } from '../data/products'
import { styleCards } from '../data/filters'
import { ProductCard } from '../ecommerce/ProductCard'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card } from '../ui/Card'
import { Rating } from '../ui/Rating'
import { useCommerceStore } from '../store/commerceStore'
import { fadeUp, stagger } from '../animations/variants'

const newsletterSchema = yup.object({ email: yup.string().email('Enter a valid email').required('Email is required') })

function ProductSection({ title, items }) {
  return (
    <section className="container-page border-b border-line py-16 text-center md:py-[72px]">
      <motion.h2 className="section-title" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>{title}</motion.h2>
      <motion.div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 text-left lg:grid-cols-4 xl:gap-x-5" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {items.map((product) => <ProductCard product={product} key={product.id} />)}
      </motion.div>
      <Button as={Link} to="/category/all" variant="outline" className="mt-9 min-w-[218px]">View All</Button>
    </section>
  )
}

export function HomePage() {
  const addToast = useCommerceStore((state) => state.addToast)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: yupResolver(newsletterSchema) })
  const newArrivals = products.filter((item) => item.collection === 'new-arrivals').slice(0, 4)
  const topSelling = products.filter((item) => item.collection === 'top-selling').slice(0, 4)

  const submit = (data) => {
    addToast({ title: 'Subscribed', message: `${data.email} is on the SHOP.CO list.` })
    reset()
  }

  return (
    <main>
      <section className="overflow-hidden bg-shell">
        <div className="container-page grid min-h-[663px] gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div className="self-center py-12 md:py-20" variants={stagger} initial="hidden" animate="visible">
            <motion.h1 className="display-title max-w-[590px] text-[36px] sm:text-[48px] lg:text-[64px]" variants={fadeUp}>FIND CLOTHES THAT MATCHES YOUR STYLE</motion.h1>
            <motion.p className="mt-6 max-w-[545px] text-sm leading-6 text-muted md:text-base" variants={fadeUp}>Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</motion.p>
            <motion.div variants={fadeUp}><Button as={Link} to="/category/all" className="mt-8 w-full sm:w-auto">Shop Now</Button></motion.div>
            <motion.div className="mt-12 flex flex-wrap justify-center gap-y-5 sm:justify-start" variants={fadeUp}>
              {heroStats.map(([value, label]) => (
                <div className="min-w-[50%] border-line px-3 text-center first:pl-0 sm:min-w-[150px] sm:border-r sm:text-left last:border-r-0" key={label}>
                  <strong className="block text-2xl leading-none md:text-[40px]">{value}</strong>
                  <span className="mt-1 block text-xs text-muted md:text-base">{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
          <div className="relative min-h-[360px] lg:min-h-full">
            <picture>
              <source media="(min-width: 1024px)" srcSet="/shopco-assets/hero-desktop.67872bf5.png" />
              <img
                src="/shopco-assets/hero-mobile.66f802cf.png"
                alt="SHOP.CO hero models"
                className="absolute inset-0 h-full w-full object-cover object-bottom lg:object-[65%_bottom]"
              />
            </picture>
          </div>
        </div>
      </section>

      <section id="brands" className="bg-ink py-8 text-white">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-10 gap-y-5 md:justify-between">
          {brandAssets.map((brand) => <img className="h-6 w-auto sm:h-8" src={brand.src} alt={brand.name} key={brand.name} />)}
        </div>
      </section>

      <ProductSection title="NEW ARRIVALS" items={newArrivals} />
      <ProductSection title="TOP SELLING" items={topSelling} />

      <section className="container-page py-12 md:py-20">
        <div className="rounded-[24px] bg-smoke px-6 py-10 md:rounded-section md:px-16 md:py-[70px]">
          <h2 className="section-title">BROWSE BY DRESS STYLE</h2>
          <div className="mt-10 grid gap-5 md:mt-16 lg:grid-cols-5 lg:grid-rows-2">
            {styleCards.map((card, index) => (
              <Link
                to={`/category/${card.slug}`}
                className={`relative h-[190px] overflow-hidden rounded-figma bg-white p-6 md:h-[289px] md:p-9 ${index === 0 || index === 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
                key={card.title}
              >
                <h3 className="relative z-10 text-2xl font-bold md:text-4xl">{card.title}</h3>
                <img className="absolute right-0 top-0 h-full w-auto object-cover" src={card.image} alt="" loading="lazy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="display-title max-w-[660px] text-[32px] md:text-5xl">OUR HAPPY CUSTOMERS</h2>
          <div className="hidden gap-4 text-2xl md:flex"><FiArrowLeft /><FiArrowRight /></div>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <Card className="p-7" key={review.name}>
              <Rating value={5} showValue={false} />
              <h3 className="mt-4 text-xl font-bold">{review.name} <span className="inline-grid h-5 w-5 place-items-center rounded-full bg-[#01AB31] text-xs text-white">✓</span></h3>
              <p className="mt-3 leading-6 text-muted">“{review.text}”</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-page relative z-10 -mb-20">
        <div className="grid gap-8 rounded-figma bg-ink p-6 text-white md:grid-cols-[1fr_350px] md:p-9 lg:px-16">
          <h2 className="display-title max-w-[560px] text-[32px] md:text-[40px]">STAY UPTO DATE ABOUT OUR LATEST OFFERS</h2>
          <form className="grid gap-3" onSubmit={handleSubmit(submit)}>
            <Input icon={<FiMail />} placeholder="Enter your email address" {...register('email')} error={errors.email?.message} />
            <Button variant="secondary" type="submit">Subscribe to Newsletter</Button>
          </form>
        </div>
      </section>
    </main>
  )
}
