import React from 'react';

const App = () => {
    const myName = "Mariia";

 
    const imageData = {

        src: "https://images.unsplash.com/photo-1530092285049-1c42085fd395?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1bW1lciUyMGZsb3dlcnN8ZW58MHx8MHx8fDA%3D",
        alt: "Приклад зображення для React"
    };


    const siteLink = {
        name: "Google",
        url: "https://www.google.com/"
    };


    const num1 = 15;
    const num2 = 8;
    const sum = num1 + num2;


    const colors = ["Червоний", "Синій", "Зелений", "Жовтий", "Фіолетовий"];

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
            <div className="max-w-4xl w-full bg-white shadow-2xl rounded-xl p-8 space-y-8 border border-gray-200">

                {/* 2. Виведення імені в h1 (використання змінної через {}) */}
                <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 border-b-4 border-indigo-100 pb-4 text-center">
                    Привіт, {myName}!
                </h1>

                {/* 3. Елемент p з привітанням */}
                <p className="text-xl text-gray-700 text-center bg-indigo-50 p-3 rounded-lg">
                    Ласкаво просимо до нашого сайту!
                </p>

                <section className="space-y-4 pt-4">
                    <h2 className="text-2xl font-semibold text-gray-800">1. Динамічне зображення</h2>
                    {/* 4. Виведення зображення з використанням змінних для src та alt */}
                    <div className="flex justify-center">
                        <img
                            src={imageData.src}
                            alt={imageData.alt}
                            className="rounded-lg shadow-xl border-4 border-indigo-300 transform transition duration-300 hover:scale-[1.02] w-full max-w-md h-auto"
                        />
                    </div>
                    <p className="text-center text-sm text-gray-500">
                        Опис зображення (alt): {imageData.alt}
                    </p>
                </section>

                <section className="space-y-4 pt-4">
                    <h2 className="text-2xl font-semibold text-gray-800">2. Динамічне посилання</h2>
                    {/* 5. Виведення посилання з об'єкта */}
                    <div className="text-lg text-center">
                        Мій улюблений сайт:
                        <a
                            href={siteLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 text-blue-600 hover:text-blue-800 font-bold transition duration-150 ease-in-out underline underline-offset-4 decoration-2 decoration-blue-200 hover:decoration-blue-400 p-1 rounded-md"
                        >
                            {siteLink.name} ({siteLink.url})
                        </a>
                    </div>
                </section>

                <section className="space-y-4 pt-4">
                    <h2 className="text-2xl font-semibold text-gray-800">3. Арифметичні обчислення</h2>
                    {/* 6. Виведення суми чисел */}
                    <p className="text-2xl font-extrabold text-center bg-green-100 p-4 rounded-xl border-l-8 border-green-500 shadow-md">
                        Сума чисел {num1} і {num2}: &nbsp;
                        <span className="text-green-700">{sum}</span>
                    </p>
                </section>


                <section className="space-y-4 pt-4">
                    <h2 className="text-2xl font-semibold text-gray-800">4. Відображення списку (метод map)</h2>
                    {/* 7. Виведення масиву кольорів за допомогою map */}
                    <ul className="space-y-3 p-4 bg-gray-50 rounded-lg shadow-inner list-none">
                        {colors.map((color, index) => (
                            <li
                                key={index}
                                className="flex items-center text-lg p-2 rounded-md transition duration-150 hover:bg-gray-100 border-l-4 border-indigo-400"
                            >
                                <span
                                    className="inline-block w-4 h-4 rounded-full mr-3 shadow-inner border border-gray-300"
                                    style={{ backgroundColor: color.toLowerCase() }}
                                ></span>
                                Назва кольору: <span className="font-medium ml-1">{color}</span>
                            </li>
                        ))}
                    </ul>
                </section>

            </div>
        </div>
    );
};

export default App;