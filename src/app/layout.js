import { Fira_Sans } from "next/font/google";

import "./globals.css";

const fira_Sans = Fira_Sans({
    subsets: ["latin"],
    weight: ['100', '300', '400', '500', '700', '900']
});

export const metadata = {
    title: "RouteEngine Dynamics Inc",
    description: "RouteEngine Dynamics Inc",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${fira_Sans.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
