import "./globals.css";

export const metadata = {
  title: "Keep Me Logged In",
  description: "Auth lab: store a JWT in localStorage and stay logged in.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
