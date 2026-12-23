import { Cormorant_Garamond } from "next/font/google";
import type { Metadata } from "next";
import { Library } from "./Library";
import "./library.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--library-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Library · baltoratora",
  description:
    "Read nine illustrated volumes, from psychology to Earth sciences. Explore numbered topics, examples and a searchable glossary.",
  alternates: { canonical: "/library" },
};

export default function LibraryPage() {
  return (
    <div className={display.variable}>
      <Library />
    </div>
  );
}
