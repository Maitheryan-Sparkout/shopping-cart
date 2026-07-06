import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Kids Wear Shopping Cart",
  description: "Shopping Cart using Next.js and Redux Toolkit",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}