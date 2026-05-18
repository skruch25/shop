import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'

export function Carousel({ items, renderItem, slidesPerView = 3 }) {
  return (
    <Swiper modules={[Navigation]} navigation spaceBetween={20} slidesPerView={1.08} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView } }}>
      {items.map((item) => <SwiperSlide key={item.id || item.name}>{renderItem(item)}</SwiperSlide>)}
    </Swiper>
  )
}
