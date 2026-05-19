import React from "react";
import PlayerCard from "./Cards";
import luka from "../luka.jpg"
import mbappe from "../mbappe.jpg"
import halland from "../halland.jpg"
export default function Players() {
    let igrac1 = {
        name: "Luka Modric",
        club: "AC Milan",
        opis: "Vezni igrac poznat po mirnoci, dodavanju i velikom iskustvu.Nadimci:maestro,magician",
        image: luka,
    };

    let igrac2 = {
        name: "Kylian Mbappe",
        club: "Real Madrid",
        opis: "Napadac koji koristi brzinu, dribling i odlicnu zavrsnicu.Nadimci:njina kornjaca,The dictator",
        image:
            mbappe,
    };

    let igrac3 = {
        name: "Erling Haaland",
        club: "Manchester City",
        opis: "Snazan napadac koji je posebno opasan u kaznenom prostoru.Nadimci:robot,viking",
        image:
            halland,
    };

    return (
        <section>
            <div className="text-panel">
                <h2>Igraci</h2>
                <p>Jedni od najboljih igraca danasnjeg doba</p>
            </div>

            <div className="card-grid">
                <PlayerCard props={igrac1} />
                <PlayerCard props={igrac2} />
                <PlayerCard props={igrac3} />
            </div>
        </section>
    );
}
