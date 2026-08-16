import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vexisemoto.com"),

  title: {
    default: "Vexis E Moto | Best Electric Scooters & Electric Bikes in India",
    template: "%s | Vexis E Moto",
  },

  description:
    "Vexis E Moto is a leading electric vehicle company in India offering premium electric scooters, electric bikes, EV motorcycles, and sustainable mobility solutions. Discover the best EVs with advanced technology, long-range batteries, and affordable pricing across Delhi, Bangalore, Mumbai, Hyderabad, Chennai, Pune, Ahmedabad, Kolkata, Jaipur, Surat, and all over India.",

  applicationName: "Vexis E Moto",

  keywords: [
    "Vexis E Moto",
    "Electric Scooter",
    "Electric Bike",
    "Electric Motorcycle",
    "Electric Vehicle",
    "Electric Vehicles India",
    "EV India",
    "Best Electric Scooter India",
    "Best Electric Bike India",
    "Electric Two Wheeler",
    "Affordable Electric Scooter",
    "Premium EV",
    "Smart Electric Scooter",
    "EV Dealer India",
    "Electric Mobility",
    "Eco Friendly Vehicles",
    "Battery Powered Scooter",
    "Best EV Company",
    "Electric Scooter Delhi",
    "Electric Scooter Bangalore",
    "Electric Scooter Mumbai",
    "Electric Scooter Hyderabad",
    "Electric Scooter Chennai",
    "Electric Scooter Pune",
    "Electric Scooter Ahmedabad",
    "Electric Scooter Surat",
    "Electric Scooter Jaipur",
    "Electric Scooter Kolkata",
    "Electric Bike Delhi",
    "Electric Bike Bangalore",
    "Electric Bike India",
    "Buy Electric Scooter Online",
    "Buy Electric Bike",
    "Made in India EV",
    "Electric Mobility Solutions",
  ],

  authors: [{ name: "Vexis E Moto" }],
  creator: "Vexis E Moto",
  publisher: "Vexis E Moto",

  alternates: {
    canonical: "https://vexisemoto.com",
  },

  icons: {
    icon: "/vlogo.png",
    shortcut: "/vlogo.png",
    apple: "/vlogo.png",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vexisemoto.com",
    siteName: "Vexis E Moto",
    title:
      "Vexis E Moto | India's Premium Electric Scooter & Electric Bike Brand",
    description:
      "Explore premium electric scooters, electric bikes, and EV mobility solutions from Vexis E Moto. Designed for India's roads with cutting-edge technology and sustainable performance.",
    images: [
      {
        url: "/vlogo.png",
        width: 1200,
        height: 630,
        alt: "Vexis E Moto Electric Vehicle",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Vexis E Moto | Electric Vehicles in India",
    description:
      "India's trusted EV brand for premium electric scooters, bikes, and sustainable mobility.",
    images: ["/vlogo.png"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Automotive",
  other: {
    "facebook-domain-verification": "y6yrfdx9a2i8zu8fml6v9nxev1t2bb",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
