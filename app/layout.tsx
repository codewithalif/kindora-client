import type { Metadata } from "next"; import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css"; import { Providers } from "@/components/providers"; import { Navbar } from "@/components/navbar"; import { Footer } from "@/components/footer";
const inter=Inter({subsets:["latin"],variable:"--font-sans"});
const jakarta=Plus_Jakarta_Sans({subsets:["latin"],variable:"--font-display"});
export const metadata:Metadata={title:"KINDORA — Small Acts. Greater Impact.",description:"Community events & social impact platform. Join clean-ups, plantations, donations and more."};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" suppressHydrationWarning><body className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
    <Providers><Navbar/><main className="min-h-[70vh]">{children}</main><Footer/></Providers>
  </body></html>;
}
