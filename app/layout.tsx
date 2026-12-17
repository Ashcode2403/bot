import type {Metadata} from "next";import {Cormorant_Garamond,Manrope} from "next/font/google";import "./globals.css";import {CartProvider} from "@/components/cart-provider";import {Header} from "@/components/header";import {Footer} from "@/components/footer";
const cormorant=Cormorant_Garamond({subsets:["latin"],weight:["400","500"],variable:"--font-cormorant",display:"swap"});
const manrope=Manrope({subsets:["latin"],weight:["400","500","600"],variable:"--font-manrope",display:"swap"});
export const metadata:Metadata={title:"H&H Boutique | A little more you",description:"Thoughtful Indian occasionwear and everyday elegance. Discover the H&H Boutique collection."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${cormorant.variable} ${manrope.variable}`}><CartProvider><Header/><main>{children}</main><Footer/></CartProvider></body></html>}
