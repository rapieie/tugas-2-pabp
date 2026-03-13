import '../styles/globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Task Manager App',
  description: 'A modern task manager built with Next.js and Tailwind CSS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
