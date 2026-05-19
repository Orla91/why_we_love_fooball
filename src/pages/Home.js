import nogomet from "../nogomet.jpg"
export default function Home() {
    return (
        <div className="text-center">
            <h2 className="text-6xl font-black">
                Dobrodošli u svijet nogometa
            </h2>

            <p className="mt-6 text-xl leading-8">
                Nogomet je najpopularniji sport na svijetu.
            </p>

            <img
                src={nogomet}
                alt="Nogomet"
                className="rounded-3xl mt-10 shadow-2xl mx-auto"
            />
        </div>
    );
}