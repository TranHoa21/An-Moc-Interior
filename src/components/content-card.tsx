import Image from 'next/image';
import Link from 'next/link';
import type { ContentItem } from '@/lib/content';
export function ContentCard({item,base}:{item:ContentItem;base:string}){return <article><Link href={`${base}/${item.slug}`}><div className="relative aspect-[1.35] overflow-hidden"><Image src={item.image} alt={item.title} fill className="object-cover transition duration-500 hover:scale-105"/></div><p className="mt-3 text-[9px] uppercase tracking-wider text-[#a38a62]">{item.category}{item.date?` · ${item.date}`:''}</p><h2 className="serif mt-2 text-2xl leading-tight">{item.title}</h2><p className="mt-2 text-xs leading-5 text-stone-500">{item.excerpt}</p></Link></article>}
