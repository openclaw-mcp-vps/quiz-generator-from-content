import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizGen — Generate Quizzes from Any Content",
  description: "Paste any article or transcript and instantly generate multiple-choice quizzes with explanations for student assessment."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="761fd587-83d6-42e7-b3aa-e718cff50db9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
