import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { Link } from 'react-router-dom';
import { Printer, Mail } from 'lucide-react';

const details = [
  ['Legal name', 'InsightMatches Corp. · 인사이트매치스 주식회사'],
  ['Organisation type', 'Private company'],
  ['Headquarters', 'Busan, South Korea'],
  ['Incorporated', '2025'],
  ['Business registration number', '793-88-03747'],
  ['Corporate registration number', '180111-0160542'],
  ['Participant Identification Code (PIC)', '870627090'],
];

const contributions = [
  ['Digital tools and pilots', 'Develop and test software supporting funding discovery, proposal preparation and partner search.'],
  ['Consortium development', 'Identify complementary organisations and support connections between European and Korean research and business communities.'],
  ['Stakeholder engagement', 'Support workshops, networking events, user feedback and dissemination activities.'],
  ['Proposal development', 'Contribute to concept notes, research proposals and project planning with consortium partners.'],
];

export default function PIF() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO title="Partner Information Form | InsightMatches" description="InsightMatches company profile, expertise and potential contributions to research and innovation consortia." canonical="/pif" />
      <div className="print:hidden"><Navbar /></div>
      <main className="mx-auto max-w-4xl px-5 pb-16 pt-28 print:pt-0" id="pif">
        <header className="border-b border-border pb-8 mb-8">
          <p className="text-primary font-semibold mb-3">InsightMatches · Partner profile</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5">Partner Information Form</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Connecting research ideas, funding opportunities and partners across Europe and South Korea.</p>
          <div className="flex flex-wrap gap-3 mt-6 print:hidden">
            <a href="mailto:info@insightmatches.com" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-3"><Mail size={18} aria-hidden="true" />Discuss a partnership</a>
            <a href="/downloads/InsightMatches-PIF.pdf" download className="inline-flex items-center rounded-lg border border-border px-5 py-3">Download PDF</a>
            <a href="/downloads/InsightMatches-PIF.docx" download className="inline-flex items-center rounded-lg border border-border px-5 py-3">Download Word</a>
            <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3"><Printer size={18} aria-hidden="true" />Print / Save as PDF</button>
          </div>
        </header>
        <section className="mb-10" aria-labelledby="organisation">
          <h2 id="organisation" className="text-2xl font-semibold mb-4">Organisation details</h2>
          <dl className="divide-y divide-border border border-border rounded-xl overflow-hidden">
            {details.map(([label, value]) => <div key={label} className="grid sm:grid-cols-2 gap-1 p-4"><dt className="text-muted-foreground">{label}</dt><dd className="font-medium break-words">{value}</dd></div>)}
          </dl>
          <p className="text-sm text-muted-foreground mt-3">This profile concerns the Korean company. Please contact us for the registered address and documentation required for your application.</p>
        </section>
        <section className="mb-10" aria-labelledby="activities">
          <h2 id="activities" className="text-2xl font-semibold mb-4">Activities and expertise</h2>
          <p className="leading-relaxed">InsightMatches develops an AI-assisted platform to help researchers, startups and organisations discover funding opportunities, prepare concept notes and find potential project partners. Our work combines software development, proposal support and international collaboration.</p>
        </section>
        <section className="mb-10" aria-labelledby="contributions">
          <h2 id="contributions" className="text-2xl font-semibold mb-2">Potential consortium contributions</h2>
          <p className="text-muted-foreground mb-5">Roles and deliverables are agreed for each project.</p>
          <div className="grid sm:grid-cols-2 gap-4">{contributions.map(([title, body]) => <article key={title} className="border border-border rounded-xl p-5 break-inside-avoid"><h3 className="font-semibold mb-2">{title}</h3><p className="text-muted-foreground leading-relaxed">{body}</p></article>)}</div>
        </section>
        <section className="mb-10" aria-labelledby="experience">
          <h2 id="experience" className="text-2xl font-semibold mb-4">Relevant experience</h2>
          <p className="leading-relaxed">Our ongoing activities include developing the InsightMatches platform, collecting pilot-user feedback and supporting research funding and partner discovery. These activities are distinct from participation in funded consortium projects.</p>
          <p className="leading-relaxed mt-3">Project-specific references and team biographies can be supplied when discussing a proposed role.</p>
        </section>
        <section className="border-t border-border pt-7" aria-labelledby="contact">
          <h2 id="contact" className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="font-semibold">Paul Thomas Conversy</p><p className="text-muted-foreground mb-3">Founder and CEO · Partnership enquiries</p>
          <a className="text-primary underline break-all" href="mailto:info@insightmatches.com">info@insightmatches.com</a>
          <p className="mt-2">www.insightmatches.com/pif</p>
          <div className="flex gap-5 mt-5 print:hidden"><Link className="underline" to="/eu-pic">Registration information</Link><Link className="underline" to="/about/gep">Gender Equality Plan</Link></div>
          <p className="text-sm text-muted-foreground mt-6">Updated 15 December 2026</p>
        </section>
      </main>
      <div className="print:hidden"><Footer /></div>
      <style>{`@media print { @page { size: A4; margin: 16mm; } [aria-label="Platform demo"] { display: none !important; } #pif { font-size: 10pt; padding-bottom: 0; } #pif header { padding-bottom: 12px; margin-bottom: 16px; } #pif h1 { font-size: 24pt; } #pif h2 { font-size: 15pt; } #pif section { margin-bottom: 18px; } #pif dl > div { padding: 6px 10px; } #pif article { padding: 10px; } #pif section[aria-labelledby="contact"] { break-inside: avoid; } body, #pif { background: white !important; color: black !important; } #pif p, #pif dt { color: #333 !important; } #pif h2, #pif h3 { break-after: avoid; } #pif a { color: black !important; } }`}</style>
    </div>
  );
}
