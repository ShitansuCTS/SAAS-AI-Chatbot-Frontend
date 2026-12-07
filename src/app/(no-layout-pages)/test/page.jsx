
"use client";

import { useEffect } from "react";

export default function WebsitePreview() {
   

    return (
        <div className="min-h-screen bg-[#f8f7fc] text-[#17152b]">
            {/* Header */}
            <header className="border-none">
                <div className="mx-auto max-w-screen-xl px-8 py-5">
                    <nav className="flex items-center justify-between">
                        <h3
                            id="client-brand-name"
                            className="text-2xl font-bold"
                        >
                            Your Brand
                        </h3>

                        <a href="https://www.thinkstack.ai/">
                            <img
                                src="https://www.thinkstack.ai/assets/images/thinkstack-logo.svg"
                                className="w-32 md:w-36"
                                alt="Thinkstack Logo"
                            />
                        </a>
                    </nav>
                </div>
            </header>

            {/* Main */}
            <main>
                <section>
                    <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-screen-xl flex-col items-center justify-center px-8 text-center">
                        <h1 className="flex w-full flex-col text-4xl font-bold leading-tight md:w-3/4 lg:text-6xl">
                            We just built a custom chatbot for your website{" "}
                            <span
                                id="client-brand-site"
                                className="bg-gradient-to-r from-purple-600 via-sky-500 to-blue-600 bg-clip-text text-transparent"
                            >
                                your website
                            </span>
                        </h1>

                        <div className="relative mt-16 flex flex-col items-start">
                            <p className="relative left-[-3rem] rounded-md bg-white px-3 py-2 text-sm shadow-md md:left-[-4rem]">
                                Try your{" "}
                                <span
                                    id="client-bot-name"
                                    className="font-semibold"
                                >
                                    Your Brand
                                </span>{" "}
                                bot
                            </p>

                            <img
                                src="https://www.thinkstack.ai/assets/images/arrow.svg"
                                className="hidden w-full max-w-[360px] md:flex"
                                alt="Arrow pointing to chatbot"
                            />

                            <img
                                src="https://www.thinkstack.ai/assets/images/arrow-mobile.svg"
                                className="flex w-32 md:hidden"
                                alt="Arrow pointing to chatbot"
                            />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
