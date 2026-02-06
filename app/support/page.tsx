import { Metadata } from "next";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
    title: "Support | Sony WH-1000XM6",
    description: "Get help with your Sony WH-1000XM6 headphones.",
};

export default function SupportPage() {
    return (
        <main className="relative bg-sony-black min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-sony-cyan text-sm font-medium tracking-widest uppercase mb-6 block">
                        We're here to help
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        Support
                    </h1>
                    <p className="text-xl text-white/60 max-w-xl mx-auto">
                        Find answers, troubleshoot issues, and get the most out of your WH-1000XM6.
                    </p>
                </div>
            </section>

            {/* Support Cards */}
            <section className="py-20 px-8">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Quick Start */}
                    <div className="group p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-sony-cyan/50 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-sony-blue/20 flex items-center justify-center mb-6">
                            <svg className="w-6 h-6 text-sony-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Quick Start Guide</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Get up and running in minutes with our step-by-step setup guide.
                        </p>
                    </div>

                    {/* Bluetooth Pairing */}
                    <div className="group p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-sony-cyan/50 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-sony-blue/20 flex items-center justify-center mb-6">
                            <svg className="w-6 h-6 text-sony-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Bluetooth Pairing</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Connect to your devices seamlessly with multipoint connection.
                        </p>
                    </div>

                    {/* App Settings */}
                    <div className="group p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-sony-cyan/50 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-sony-blue/20 flex items-center justify-center mb-6">
                            <svg className="w-6 h-6 text-sony-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Sony Headphones App</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Customize your sound, ANC levels, and gestures with the companion app.
                        </p>
                    </div>

                    {/* Firmware Updates */}
                    <div className="group p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-sony-cyan/50 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-sony-blue/20 flex items-center justify-center mb-6">
                            <svg className="w-6 h-6 text-sony-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Firmware Updates</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Keep your headphones up to date with the latest features and improvements.
                        </p>
                    </div>

                    {/* Troubleshooting */}
                    <div className="group p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-sony-cyan/50 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-sony-blue/20 flex items-center justify-center mb-6">
                            <svg className="w-6 h-6 text-sony-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Troubleshooting</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Common issues and solutions to get you back to listening.
                        </p>
                    </div>

                    {/* Contact */}
                    <div className="group p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-sony-cyan/50 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-sony-blue/20 flex items-center justify-center mb-6">
                            <svg className="w-6 h-6 text-sony-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Contact Us</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Reach out to our support team for personalized assistance.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 px-8 border-t border-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-white mb-12 text-center">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                        <details className="group p-6 bg-white/5 rounded-xl border border-white/10">
                            <summary className="flex justify-between items-center cursor-pointer list-none text-white font-medium">
                                How long does the battery last?
                                <span className="text-sony-cyan">+</span>
                            </summary>
                            <p className="mt-4 text-white/60 text-sm leading-relaxed">
                                WH-1000XM6 delivers up to 40 hours of playback with ANC on, or 50 hours with ANC off. A 3-minute quick charge provides 3 hours of playback.
                            </p>
                        </details>
                        <details className="group p-6 bg-white/5 rounded-xl border border-white/10">
                            <summary className="flex justify-between items-center cursor-pointer list-none text-white font-medium">
                                Can I connect to multiple devices?
                                <span className="text-sony-cyan">+</span>
                            </summary>
                            <p className="mt-4 text-white/60 text-sm leading-relaxed">
                                Yes, WH-1000XM6 supports multipoint connection, allowing you to stay connected to two Bluetooth devices simultaneously and switch seamlessly.
                            </p>
                        </details>
                        <details className="group p-6 bg-white/5 rounded-xl border border-white/10">
                            <summary className="flex justify-between items-center cursor-pointer list-none text-white font-medium">
                                Is there a wired option?
                                <span className="text-sony-cyan">+</span>
                            </summary>
                            <p className="mt-4 text-white/60 text-sm leading-relaxed">
                                Yes, you can use the included 3.5mm audio cable for wired listening. Hi-Res Audio is supported when connected via the optional USB-C cable.
                            </p>
                        </details>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 text-center text-white/20 text-sm border-t border-white/5">
                <p>Sony WH-1000XM6 Support. Design Concept.</p>
            </footer>
        </main>
    );
}
