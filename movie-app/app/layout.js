import "./globals.css";

export const metadata = {
  title: "Movie App",
  description: "Movie streaming catalog",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}