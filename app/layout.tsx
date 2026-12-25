import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/cormorant-garamond/index.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./style.css";
import { bio } from "./content";
export const metadata = {
  title: bio.name + " | " + bio.role,
  description:
    bio.intro + " Explore my projects and research at " + bio.university + ".",
  authors: [{ name: bio.name }],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
