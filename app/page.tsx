"use client";

import { useMemo, useState } from "react";
import { Calculator, FileText, MessageCircle, Plus, Printer, ShieldCheck, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LineItem = { id: number; name: string; quantity: number; price: number };
const money = (v: number) => new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR", minimumFractionDigits: 2 }).format(v || 0);

export default function Home() {
  const [docType, setDocType] = useState<"Invoice" | "Quotation">("Invoice");
  const [business, setBusiness] = useState("My Business");
  const [customer, setCustomer] = useState("");
  const [discount, setDiscount] = useState(0);
  const [items, setItems] = useState<LineItem[]>([{ id: 1, name: "", quantity: 1, price: 0 }]);
  const [cost, setCost] = useState(0), [selling, setSelling] = useState(0), [units, setUnits] = useState(1);
  const [phone, setPhone] = useState("94");
  const [message, setMessage] = useState("Hello! I would like to know more about your products.");
  const subtotal = useMemo(() => items.reduce((s, i) => s + i.quantity * i.price, 0), [items]);
  const total = Math.max(0, subtotal - discount), totalCost = cost * units, revenue = selling * units, profit = revenue - totalCost;
  const margin = revenue > 0 ? profit / revenue * 100 : 0, markup = totalCost > 0 ? profit / totalCost * 100 : 0;
  const waUrl = `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;
  const updateItem = (id: number, field: "name" | "quantity" | "price", value: string) => setItems(items.map(i => i.id === id ? { ...i, [field]: field === "name" ? value : Number(value) } : i));

  return <main>
    <header className="topbar no-print">
      <a className="brand" href="#top"><span className="brand-mark">LB</span><span><strong>LankaBiz</strong><small>Free Business Tools</small></span></a>
      <div className="privacy-pill"><ShieldCheck size={16}/> Your data stays on this device</div>
    </header>
    <section className="intro no-print" id="top">
      <div><p className="eyebrow">MADE FOR SRI LANKAN SMALL BUSINESSES</p><h1>වැඩේ ලේසි කරන<br/><span>නොමිලේ business tools.</span></h1><p>Invoice, quotation, ලාභ ගණනය සහ WhatsApp links—account එකක් නැතිව, සිංහලෙන්ම.</p></div>
      <div className="quick-stat"><strong>100% Free</strong><span>No signup · No data upload · Mobile friendly</span></div>
    </section>
    <section className="workspace">
      <Tabs defaultValue="invoice">
        <TabsList className="tool-tabs no-print"><TabsTrigger value="invoice"><FileText/> Invoice / Quotation</TabsTrigger><TabsTrigger value="profit"><Calculator/> Profit Calculator</TabsTrigger><TabsTrigger value="whatsapp"><MessageCircle/> WhatsApp Link</TabsTrigger></TabsList>
        <TabsContent value="invoice"><div className="tool-grid">
          <div className="panel form-panel no-print">
            <Heading step="01" title="Invoice details" text="Fill in the details below"/>
            <div className="segmented"><button className={docType === "Invoice" ? "active" : ""} onClick={() => setDocType("Invoice")}>Invoice</button><button className={docType === "Quotation" ? "active" : ""} onClick={() => setDocType("Quotation")}>Quotation</button></div>
            <div className="fields two-cols"><Field label="Business name"><Input value={business} onChange={e => setBusiness(e.target.value)}/></Field><Field label="Customer name"><Input placeholder="Customer name" value={customer} onChange={e => setCustomer(e.target.value)}/></Field></div>
            <div className="items-heading"><Label>Items / Services</Label><span>{items.length} item{items.length !== 1 ? "s" : ""}</span></div>
            <div className="line-items">{items.map((item, index) => <div className="line-item" key={item.id}><span className="item-number">{index + 1}</span><Input aria-label="Item name" placeholder="Item or service" value={item.name} onChange={e => updateItem(item.id,"name",e.target.value)}/><Input aria-label="Quantity" type="number" min="1" value={item.quantity} onChange={e => updateItem(item.id,"quantity",e.target.value)}/><Input aria-label="Unit price" type="number" min="0" placeholder="Price" value={item.price || ""} onChange={e => updateItem(item.id,"price",e.target.value)}/><Button aria-label="Remove item" variant="ghost" size="icon" disabled={items.length === 1} onClick={() => setItems(items.filter(x => x.id !== item.id))}><Trash2/></Button></div>)}</div>
            <Button variant="outline" onClick={() => setItems([...items,{id:Date.now(),name:"",quantity:1,price:0}])}><Plus/> Add another item</Button>
            <div className="discount-row"><Label htmlFor="discount">Discount (LKR)</Label><Input id="discount" type="number" min="0" value={discount || ""} onChange={e => setDiscount(Number(e.target.value))}/></div>
          </div>
          <div className="panel invoice-preview"><div className="doc-header"><div><span className="doc-label">{docType}</span><h2>{business || "My Business"}</h2></div><div className="doc-date">{new Date().toLocaleDateString("en-GB")}</div></div><div className="bill-to"><span>BILL TO</span><strong>{customer || "Customer name"}</strong></div><table><thead><tr><th>Description</th><th>Qty</th><th>Price</th><th>Amount</th></tr></thead><tbody>{items.map(i => <tr key={i.id}><td>{i.name || "Item / Service"}</td><td>{i.quantity}</td><td>{money(i.price)}</td><td>{money(i.quantity*i.price)}</td></tr>)}</tbody></table><div className="totals"><p><span>Subtotal</span><strong>{money(subtotal)}</strong></p><p><span>Discount</span><strong>- {money(discount)}</strong></p><p className="grand-total"><span>Total</span><strong>{money(total)}</strong></p></div><p className="thank-you">Thank you for your business!</p><Button className="print-button no-print" onClick={() => window.print()}><Printer/> Print / Save PDF</Button></div>
        </div></TabsContent>
        <TabsContent value="profit"><div className="single-tool"><div className="panel form-panel"><Heading step="02" title="Profit calculator" text="Know your real margin before setting a price"/><div className="fields three-cols"><Field label="Cost per item (LKR)"><Input type="number" min="0" value={cost || ""} onChange={e => setCost(Number(e.target.value))}/></Field><Field label="Selling price (LKR)"><Input type="number" min="0" value={selling || ""} onChange={e => setSelling(Number(e.target.value))}/></Field><Field label="Number of items"><Input type="number" min="1" value={units} onChange={e => setUnits(Math.max(1,Number(e.target.value)))}/></Field></div><div className="results-grid"><Result label="Revenue" value={money(revenue)}/><Result label="Total cost" value={money(totalCost)}/><Result label="Net profit" value={money(profit)} good={profit>=0}/><Result label="Profit margin" value={`${margin.toFixed(1)}%`} good={margin>=0}/><Result label="Markup" value={`${markup.toFixed(1)}%`} good={markup>=0}/></div>{selling>0&&margin<20&&<div className="tip">💡 Your profit margin is below 20%. Remember to include delivery, packaging and payment fees.</div>}</div></div></TabsContent>
        <TabsContent value="whatsapp"><div className="single-tool"><div className="panel form-panel"><Heading step="03" title="WhatsApp link generator" text="Create a direct customer chat link"/><div className="fields"><Field label="WhatsApp number (with country code)"><Input placeholder="94771234567" value={phone} onChange={e => setPhone(e.target.value)}/></Field><Field label="Pre-filled message"><textarea rows={5} value={message} onChange={e => setMessage(e.target.value)}/></Field></div><div className="link-output"><code>{waUrl}</code><Button onClick={() => navigator.clipboard.writeText(waUrl)}>Copy link</Button></div><Button className="whatsapp-button" asChild><a href={waUrl} target="_blank" rel="noreferrer"><MessageCircle/> Test on WhatsApp</a></Button></div></div></TabsContent>
      </Tabs>
    </section>
    <footer className="no-print"><strong>LankaBiz Tools</strong><span>Free & open source · Built for Sri Lankan entrepreneurs</span></footer>
  </main>;
}
function Field({label,children}:{label:string;children:React.ReactNode}){return <div className="field"><Label>{label}</Label>{children}</div>}
function Heading({step,title,text}:{step:string;title:string;text:string}){return <div className="panel-heading"><div><span className="step">{step}</span><h2>{title}</h2></div><p>{text}</p></div>}
function Result({label,value,good}:{label:string;value:string;good?:boolean}){return <div className={`result ${good===undefined?"":good?"positive":"negative"}`}><span>{label}</span><strong>{value}</strong></div>}
