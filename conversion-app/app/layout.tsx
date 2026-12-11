
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Physics Hub",
    description: "Your physics calculations and conversion toolkit.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
