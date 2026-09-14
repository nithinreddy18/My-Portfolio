import { Space_Grotesk, Outfit } from "next/font/google";
import "./globals.css";
import FluidBackground from "@/components/layout/FluidBackground";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Nithin Reddy Malluri | AI Developer & Software Engineer",
  description: "Portfolio of Nithin Reddy Malluri, M.Sc. student in AI and Machine Learning at TU Darmstadt, with industry experience in Large Language Models, Agentic Workflows, and Data Engineering.",
  keywords: ["AI Developer", "Software Engineer", "Machine Learning", "RAG", "Data Engineering", "Nithin Reddy Malluri"],
  authors: [{ name: "Nithin Reddy Malluri" }],
  openGraph: {
    title: "Nithin Reddy Malluri - AI Developer",
    description: "Portfolio showcasing AI, ML, and Software Engineering projects.",
    url: "https://github.com/nithinreddy18",
    siteName: "Nithin Reddy Malluri Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground transition-colors duration-300 overflow-x-hidden selection:bg-primary selection:text-white`}
      >
        <FluidBackground />
        <div className="relative min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
