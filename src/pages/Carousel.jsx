import { useState } from "react";
import insert_note from "../img/insert_note.jpg"
import insert_user from "../img/insert_user.jpg"
import insert_tag from "../img/insert_tag.jpg"
import update_note from "../img/update_note.jpg"
import delete_note from "../img/delete_note.jpg"

const slides = [
    {
        id: 1,
        image: insert_note,
        text: "Insetar Nota",
    },
    {
        id: 2,
        image: insert_user,
        text: "Insertar Usuario",
    },
    {
        id: 3,
        image: insert_tag,
        text: "Insertar Etiqueta",
    },
    {
        id: 4,
        image: update_note,
        text: "Actualizar Nota",
    },
    {
        id: 5,
        image: delete_note,
        text: "Eliminar Nota",
    }
];

export const Carousel = () => {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    return (
        <div className="relative w-full max-w-3xl mx-auto">
            <div className="flex justify-center items-center overflow-hidden h-[500px] rounded-xl bg-white shadow-[0_0_15px_rgba(0,0,0,0.10)] p-4">
                <img
                    src={slides[current].image}
                    alt={slides[current].text}
                    className="object-cover"
                />
            </div>


            <p className="text-center mt-4 text-lg">{slides[current].text}</p>

            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70"
            >
                ◀
            </button>

            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70"
            >
                ▶
            </button>

            <div className="flex justify-center mt-3 space-x-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 rounded-full ${current === index ? "bg-gray-800" : "bg-gray-400"
                            }`}
                    ></button>
                ))}
            </div>
        </div>
    );
};
