import React from "react";
import history from "../history.jpg"
export default function History() {
    return (
        <section className="page-grid">
            <div className="text-panel">
                <h2>Povijest nogometa</h2>
                <p>
                    Suvremeni nogomet razvio se u Engleskoj u 19. stoljecu. Pravila su se
                    postupno ujednacila, klubovi su se poceli organizirati, a utakmice su
                    postale vazan dio sportskog i drustvenog zivota.
                </p>
            </div>

            <img
                className="page-image"
                src={history}
                alt="Stari nogometni stadion"
            />
        </section>
    );
}
