import { useState } from "react";

export default function Arbol() {

    const [encendido, setEncendido] = useState(false);

    return (
        <div className="zona-arbol">

            <div className="estrella">★</div>

            <div className="arbol">
                <div className={encendido ? "encendidas" : "apagadas"}>
                    <p>●</p>
                    <p>● ●</p>
                    <p>● ● ●</p>
                    <p>● ● ● ●</p>
                </div>
            </div>

            <div className="tronco"></div>

            <button onClick={() => setEncendido(!encendido)}>
                {encendido ? "Apagar luces" : "Encender luces"}
            </button>
        </div>
    );
}