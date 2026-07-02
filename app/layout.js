import './globals.css';

export const metadata = {
  title: 'AI Content Generator - Image Generation Dashboard',
  description: 'Generate stunning AI images with our advanced image generation dashboard',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-bg">
        {children}
      </body>
    </html>
  );
}
