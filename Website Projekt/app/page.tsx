
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Sparkles, Rocket, Workflow, Database, Share2, Cpu, ArrowRight, ShieldCheck, Mail, Phone, Linkedin, Settings2, Gauge, LineChart, Layers, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Page(){
  const [email, setEmail] = useState("");
  const features = [
    { title: "Echtzeit KPI‑Übersicht", icon: Gauge, desc: "Umsatz, Gewinn, Abweichung vs. Plan – in Sekunden." },
    { title: "Influencer‑Analyse", icon: Zap, desc: "Key Influencers & Drillthrough." },
    { title: "Autom. Aktualisierung", icon: Workflow, desc: "SharePoint/SQL – kein Copy‑Paste mehr." },
    { title: "Governance & Security", icon: ShieldCheck, desc: "RLS, Zertifizierung im Service." },
  ] as const;
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold">BI</div>
            <span className="font-semibold tracking-tight">Belotto Analytics</span>
            <Badge className="ml-3">Power BI • Fabric • Automate</Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#leistungen">Leistungen</a><a href="#cases">Use-Cases</a><a href="#prozess">Prozess</a><a href="#preise">Pakete</a><a href="#kontakt">Kontakt</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button onClick={() => document.getElementById("kontakt")?.scrollIntoView({behavior:"smooth"})}>Kostenloses Erstgespräch</Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_60rem_at_120%_-10%,#0ea5e9_0%,transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Power BI auf <span className="underline decoration-sky-400 decoration-8 underline-offset-8">Microsoft-Profi-Niveau</span>
            </motion.h1>
            <p className="mt-5 text-lg text-slate-700 max-w-xl">Wir bauen KPI‑Dashboards, die Entscheidungen beschleunigen. Neueste Power BI Version, saubere Datenmodelle, Automatisierung mit Power Query & Power Automate.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge>Sternschema</Badge><Badge>DAX Best Practices</Badge><Badge>SharePoint/OneDrive</Badge><Badge>SQL Server</Badge>
            </div>
            <div className="mt-8 flex gap-3">
              <Button onClick={() => document.getElementById("kontakt")?.scrollIntoView({behavior:"smooth"})}><span className="flex items-center gap-2"><Sparkles className="h-5 w-5" />Angebot anfordern</span></Button>
              <a href="#cases" className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-4 py-2 text-sm"><BarChart3 className="h-5 w-5" />Beispiele ansehen</a>
            </div>
            <p className="mt-4 text-sm text-slate-500">In Zagreb & Wien verfügbar • Remote in D‑A‑CH • DSGVO‑konform</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((c,i)=>(
              <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.1*i}}>
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-base"><c.icon className="h-5 w-5" />{c.title}</CardTitle></CardHeader>
                  <CardContent className="text-sm text-slate-600">{c.desc}</CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="leistungen" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8"><h2 className="text-3xl md:text-4xl font-bold tracking-tight">Unsere Leistungen</h2><p className="mt-2 text-slate-600">End‑to‑End von der Datenquelle bis zum Report im Power BI Service.</p></div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {title:"Datenmodell & DAX", bullets:["Sternschema & Beziehungen","Measures: Umsatz, Gewinn, Abweichungen, YoY, Rolling","Tooltips, Drillthrough, Bookmarks"]},
            {title:"Automatisierung", bullets:["Power Query (Ordner/SharePoint/SQL)","Power Automate für PDF→Excel","Refresh‑Strategie & Gateways"]},
            {title:"Dashboard‑Design", bullets:["KPI‑Overview, Influencer, Länderanalyse","Design‑System & UX","Mobil tauglich"]},
          ].map((s,idx)=>(
            <Card key={idx} className="rounded-2xl shadow-sm">
              <CardHeader><CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5" />{s.title}</CardTitle></CardHeader>
              <CardContent><ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">{s.bullets.map((b,i)=>(<li key={i}>{b}</li>))}</ul></CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="preise" className="bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="mb-8"><h2 className="text-3xl md:text-4xl font-bold tracking-tight">Pakete für einen schnellen Start</h2><p className="mt-2 text-slate-600">Transparente Fixpreise – individuell erweiterbar.</p></div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {name:"Starter", price:"€1.490", points:["1 KPI‑Overview Seite","Anbindung: SharePoint/Ordner","Grund‑DAX + Dokumentation"], highlight:false},
              {name:"Pro", price:"€3.900", points:["3 Seiten (Overview, Influencer, Länder)","Autom. Refresh + RLS","Workshop: Handover & Training"], highlight:true},
              {name:"Enterprise", price:"auf Anfrage", points:["SQL Server + Governance","CI‑Designsystem & Branding","Support‑SLA & Roadmap"], highlight:false},
            ].map((p,i)=>(
              <Card key={i} className={`rounded-2xl shadow-sm ${p.highlight ? "ring-2 ring-sky-400" : ""}`}>
                <CardHeader><CardTitle className="flex items-center justify-between"><span>{p.name}</span>{p.highlight && <Badge>Meist gewählt</Badge>}</CardTitle></CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{p.price}</div>
                  <ul className="mt-4 list-disc pl-5 space-y-2 text-slate-600 text-sm">{p.points.map((pt,idx)=>(<li key={idx}>{pt}</li>))}</ul>
                  <Button className="mt-6 w-full rounded-2xl" onClick={()=>document.getElementById("kontakt")?.scrollIntoView({behavior:"smooth"})}><span className="flex items-center justify-center gap-2"><ArrowRight className="h-4 w-4" /> Angebot anfragen</span></Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="bg-slate-50 border-t">
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Lass uns dein Dashboard bauen</h2>
            <p className="mt-2 text-slate-600">Beschreib kurz deine Datenquelle(n) und welche KPIs du sehen willst. Wir melden uns innerhalb von 24h.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="E‑Mail-Adresse" className="w-full sm:w-80 rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400" />
              <Button className="rounded-2xl" onClick={()=>alert(`Danke! Wir melden uns bei ${email}.`)}><Mail className="h-4 w-4 mr-2" /> Anfrage senden</Button>
            </div>
            <p className="mt-3 text-sm text-slate-500 flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> DSGVO‑konform • Keine Spam‑Mails • Widerruf jederzeit</p>
          </div>
          <div className="grid gap-4">
            <Card className="rounded-2xl shadow-sm"><CardHeader className="pb-2"><CardTitle>Kontakt</CardTitle></CardHeader><CardContent className="text-sm text-slate-600 space-y-2"><p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +43 · auf Anfrage</p><p className="flex items-center gap-2"><Linkedin className="h-4 w-4" /> LinkedIn: Riccardo Belotto</p><p className="flex items-center gap-2"><Share2 className="h-4 w-4" /> Standort: Zagreb & Wien</p></CardContent></Card>
            <Card className="rounded-2xl shadow-sm"><CardHeader className="pb-2"><CardTitle>Tech‑Stack</CardTitle></CardHeader><CardContent className="text-sm text-slate-600">Power BI Desktop & Service, Microsoft Fabric, Power Query, DAX, Power Automate, SharePoint/OneDrive, SQL Server.</CardContent></Card>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-slate-600 grid md:grid-cols-2 gap-4">
          <p>© {new Date().getFullYear()} Belotto Analytics. Alle Rechte vorbehalten.</p>
          <div className="md:text-right space-x-4"><a href="#" className="hover:underline">Impressum</a><a href="#" className="hover:underline">Datenschutz</a></div>
        </div>
      </footer>
    </div>
  );
}
