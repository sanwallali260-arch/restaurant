import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TastyBites Restaurant",
  description: "Delicious meals made with love 🍴",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-orange-50 text-gray-900 flex flex-col min-h-screen">
        {/* Navbar */}
        <header className="bg-orange-600 text-white py-4 px-8 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold">🍔 TastyBites</h1>
          <nav className="space-x-6">
            <a href="/" className="hover:text-yellow-300">Home</a>
            <a href="/about" className="hover:text-yellow-300">About</a>
            <a href="/contact" className="hover:text-yellow-300">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center py-4">
          © 2025 TastyBites | Serving Happiness Daily 🍕
        </footer>
      </body>
    </html>
  );
}
