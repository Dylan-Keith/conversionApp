
import Link from "next/link";
import "./globals.css";

const tools = [
    {
        title: "Unit Conversions",
        description:
            "Convert distance, time, mass, temperature, and other units.",
        icon: "⇄",
        href: "/base",
        color: "blue",
    },
    {
        title: "Equations",
        description:
            "Explore physics equations and calculate unknown variables.",
        icon: "∑",
        href: "/equations",
        color: "green",
    },
    {
        title: "Constants",
        description:
            "Explore fundamental physical constants and their values.",
        icon: "⚛",
        href: "/constants",
        color: "purple",
    },
    {
        title: "Currency",
        description:
            "Convert currencies and explore exchange information.",
        icon: "¤",
        href: "/currency",
        color: "orange",
    },
    {
        title: "Location Tools",
        description:
            "Explore location-based currency tools and maps.",
        icon: "⌖",
        href: "/currency/Locator",
        color: "pink",
    },
];

export default function Home() {
    return (
        <main className="home-container">

            {/* Navigation */}
            <nav className="home-nav">
                <Link href="/" className="home-logo">
                    <div className="logo-icon">⚛</div>
                    <span>Physics Hub</span>
                </Link>

                <div className="home-nav-links">
                    <Link href="/base">Conversions</Link>
                    <Link href="/equations">Equations</Link>
                    <Link href="/constants">Constants</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-label">
                        YOUR SCIENCE TOOLKIT
                    </span>

                    <h1>
                        Explore Physics.
                        <span>Understand Everything.</span>
                    </h1>

                    <p>
                        Your tools for physics calculations, equations,
                        constants, and conversions — all in one place.
                    </p>

                    <Link href="/equations" className="hero-button">
                        Explore Equations
                        <span>→</span>
                    </Link>
                </div>

                <div className="hero-decoration">
                    <div className="orbit orbit-one"></div>
                    <div className="orbit orbit-two"></div>
                    <div className="orbit orbit-three"></div>
                    <div className="atom-center">⚛</div>
                </div>
            </section>

            {/* Tools Section */}
            <section className="tools-section">
                <div className="section-heading">
                    <div>
                        <span className="section-label">GET STARTED</span>
                        <h2>Your Physics Tools</h2>
                        <p>
                            Choose a tool to get started.
                        </p>
                    </div>
                </div>

                <div className="tools-grid">
                    {tools.map((tool) => (
                        <Link
                            href={tool.href}
                            key={tool.title}
                            className="tool-card"
                        >
                            <div className={`tool-icon ${tool.color}`}>
                                {tool.icon}
                            </div>

                            <div className="tool-card-content">
                                <h3>{tool.title}</h3>
                                <p>{tool.description}</p>
                            </div>

                            <div className="card-arrow">↗</div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <div className="footer-logo">
                    <span>⚛</span>
                    Physics Hub
                </div>

                <p>
                    Your science toolkit, all in one place.
                </p>

                <span className="footer-copyright">
                    PHYSICS HUB · EXPLORE · LEARN · DISCOVER
                </span>
            </footer>

        </main>
    );
}
