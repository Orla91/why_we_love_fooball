import React from "react";
import bernabeu from "../bernabeu.jpg"
export default function Clubs() {
    return (
        <section className="page-grid">
            <div className="text-panel">
                <h2>Klubovi</h2>
                <p>
                    Veliki klubovi imaju bogatu tradiciju, jake navijace i prepoznatljiv
                    stil igre. Real Madrid, Barcelona i Manchester City primjeri su
                    klubova koji su obiljezili moderno razdoblje nogometa.
                </p>

                <ul>
                    <li>Real Madrid - europska tradicija i trofeji</li>
                    <li>Barcelona - tehnika, posjed lopte i akademija</li>
                    <li>Manchester City - moderan napadacki nogomet</li>
                </ul>
            </div>

            <img
                className="page-image"
                src={bernabeu }
                alt="Nogometni stadion"
            />
        </section>
    );
}
