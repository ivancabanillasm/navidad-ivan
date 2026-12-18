import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Heart, Star, Gift } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Deseos() {

    return (
        <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            slidesPerView={1}
        >

            <SwiperSlide>

                <Heart size={36} />

                <h3>Felicidad</h3>

                <p>Que nunca te falten motivos para sonreír.</p>

            </SwiperSlide>

            <SwiperSlide>

                <Star size={36} />

                <h3>Salud</h3>

                <p>Que disfrutes de un año lleno de buenos momentos.</p>

            </SwiperSlide>

            <SwiperSlide>

                <Gift size={36} />

                <h3>Nuevas metas</h3>

                <p>Que puedas cumplir todos tus objetivos en 2027.</p>

            </SwiperSlide>

        </Swiper>
    );
}