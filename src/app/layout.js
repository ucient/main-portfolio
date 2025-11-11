import "./globals.css";
import Main from "./Main";

export const metadata = {
  title: "The Portfolio",
  description: "Parth Makwana's portfolio..",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Main/>
        {children}
      </body>
    </html>
  );
}
