"use client";
import {createContext,useContext,useEffect,useMemo,useState,ReactNode} from "react";
import {products,type Product} from "@/data/products";
export type CartItem={key:string;product:Product;size:string;color:string;quantity:number};
type CartApi={items:CartItem[];count:number;subtotal:number;add:(p:Product,size:string,color:string,quantity?:number)=>void;update:(key:string,q:number)=>void;remove:(key:string)=>void;clear:()=>void};
const Context=createContext<CartApi|null>(null);
function restoreCart(raw:string|null):CartItem[]{
 if(!raw)return [];
 try{
  const saved:unknown=JSON.parse(raw);
  if(!Array.isArray(saved))return [];
  const restored=new Map<string,CartItem>();
  for(const value of saved){
   if(!value||typeof value!=="object")continue;
   const item=value as Partial<CartItem>;
   const slug=item.product&&typeof item.product==="object"?item.product.slug:null;
   const product=typeof slug==="string"?products.find(p=>p.slug===slug):undefined;
   if(!product||typeof item.size!=="string"||!product.sizes.includes(item.size)||typeof item.color!=="string"||!product.colors.includes(item.color)||typeof item.quantity!=="number"||!Number.isFinite(item.quantity)||item.quantity<1)continue;
   const key=`${product.slug}|${item.size}|${item.color}`;
   const quantity=Math.floor(item.quantity);
   const previous=restored.get(key);
   restored.set(key,{key,product,size:item.size,color:item.color,quantity:quantity+(previous?.quantity||0)});
  }
  return [...restored.values()];
 }catch{return []}
}
export function CartProvider({children}:{children:ReactNode}){const [items,setItems]=useState<CartItem[]>([]);const [ready,setReady]=useState(false);
 useEffect(()=>{try{setItems(restoreCart(localStorage.getItem("hh-boutique-cart")))}catch{setItems([])}setReady(true)},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem("hh-boutique-cart",JSON.stringify(items))}catch{}}},[items,ready]);
 const api=useMemo<CartApi>(()=>({items,count:items.reduce((a,b)=>a+b.quantity,0),subtotal:items.reduce((a,b)=>a+b.product.price*b.quantity,0),add:(p,size,color,quantity=1)=>setItems(old=>{const key=`${p.slug}|${size}|${color}`;const found=old.find(x=>x.key===key);return found?old.map(x=>x.key===key?{...x,quantity:x.quantity+quantity}:x):[...old,{key,product:p,size,color,quantity}]}),update:(key,q)=>setItems(old=>q<1?old.filter(x=>x.key!==key):old.map(x=>x.key===key?{...x,quantity:q}:x)),remove:key=>setItems(old=>old.filter(x=>x.key!==key)),clear:()=>setItems([])}),[items]);
 return <Context.Provider value={api}>{children}</Context.Provider>}
export function useCart(){const x=useContext(Context);if(!x)throw new Error("useCart must be used inside CartProvider");return x}
