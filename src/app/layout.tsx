import type { Metadata } from "next";
import "./globals.css";
import "./common.css";
import ClientProvider from "@/ClientProvider";
import UserContext from "@/context/UserContext";

export const metadata: Metadata = {
    title: "Full stack next project",
    description: "Project with next auth and cloudinary image uploads",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="bg-black text-white">
                <ClientProvider>
                    <UserContext>{children}</UserContext>
                </ClientProvider>
            </body>
        </html>
    );
}
