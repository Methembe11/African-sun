import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://africansun.com"),
  title: {
    default: "African Sun Hotels | Feel Special. Every Stay. Every Time.",
    template: "%s | African Sun Hotels"
  },
  description: "Discover African Sun Hotels in Zimbabwe. Explore seven distinctive hotels and resorts in Victoria Falls, Hwange, Nyanga, Harare, Mutare and Bulawayo.",
  openGraph: {
    title: "African Sun Hotels | Feel Special. Every Stay. Every Time.",
    description: "Explore the African Sun collection of hotels and resorts across Zimbabwe.",
    siteName: "African Sun Hotels",
    type: "website",
    images: ["https://ik.imagekit.io/mkhize/African%20Sun%20Assets/original/0002-Logo.png"]
  },
  icons: {
    icon: [{ url: "/favicon.png", sizes: "80x79", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png"
  }
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
