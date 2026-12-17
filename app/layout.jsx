import "./globals.css";
import "./hero.css";
export const metadata = {
  title: "Recompile — AI engineering for software engineers",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
