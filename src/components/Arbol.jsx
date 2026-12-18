import { useState } from "react";
import { Lightbulb } from "lucide-react";
import confetti from "canvas-confetti";

export default function Arbol() {

    const [encendido, setEncendido] = useState(false);

    function cambiarLuces() {

        setEncendido(!encendido);

        if (!encendido) {

            confetti({
                particleCount: 150,
                spread: 100,
                colors: ["#ffd700", "#ffffff", "#ff5050"],
                disableForReducedMotion: true
            });

        }
    }

    return (
        <div className="zona-arbol">

            <div className={encendido ? "arbol activo" : "arbol"}>

                <div className="estrella">★</div>

                <div className="rama rama1"></div>
                <div className="rama rama2"></div>
                <div className="rama rama3"></div>

                <div className="tronco"></div>

                <span className="bola bola1"></span>
                <span className="bola bola2"></span>
                <span className="bola bola3"></span>
                <span className="bola bola4"></span>
                <span className="bola bola5"></span>
                <span className="bola bola6"></span>
                <span className="bola bola7"></span>
                <span className="bola bola8"></span>
                <span className="bola bola9"></span>

                <div className="regalo regalo1"></div>
                <div className="regalo regalo2"></div>

            </div>

            <button onClick={cambiarLuces}>

                <Lightbulb size={20} />

                {encendido ? "Apagar luces" : "Encender luces"}

            </button>

        </div>
    );
}