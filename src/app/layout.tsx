import { Navbar } from "../components/Navbar";
import { AuthModal } from "../components/AuthModal";
import { AppProvider } from "../lib/context";
import "./globals.css";

export interface MetadataType {
  title: string;
  description: string;
}

export const metadata: MetadataType = {
  title: "TicketSync | Book Premium Events",
  description: "Fast, secure, and reliable ticket booking.",
};
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className="antialiased min-h-screen w-full bg-surface text-on-surface font-body-md overflow-x-hidden pb-24 md:pb-0">
        <AppProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            {children}
            <AuthModal />
          </div>
        </AppProvider>
      </body>
    </html>
  );
};

export default RootLayout;
