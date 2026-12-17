import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { Link } from 'react-router-dom';
import { Copy, Share2, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

const PAGE_URL = 'https://insightmatches.com/pif';

async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}

function CopySection({ section }: { section: string }) {
  const [status, setStatus] = useState('');
  const copy = async () => {
    const source = document.querySelector(`section[aria-labelledby="${section}"]`);
    if (!source) return;
    const clone = source.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.print\\:hidden').forEach(node => node.remove());
    const text = Array.from(clone.querySelectorAll('h2,h3,p,dt,dd,a')).map(node => node.textContent?.trim()).filter(Boolean).join('\n\n');
    try { await copyText(text); setStatus('Copied'); }
    catch { setStatus('Could not copy. Please select and copy the text.'); }
  };
  return <div className="mt-4 print:hidden"><button type="button" onClick={copy} aria-label={`Copy ${section} section`} className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm hover:bg-muted"><Copy size={15} aria-hidden="true" />Copy section</button><span role="status" className="ml-3 text-sm text-muted-foreground">{status}</span></div>;
}


const details = [
  ['Legal name', 'InsightMatches Corp. · 인사이트매치스 주식회사'],
  ['Organisation type', 'Private company'],
  ['Headquarters', 'Busan, South Korea'],
  ['Incorporated', '2025'],
  ['Legal representative', 'Paul Thomas CONVERSY'],
  ['Business registration number', '793-88-03747'],
  ['Corporate registration number', '180111-0160542'],
  ['Participant Identification Code (PIC)', '870627090'],
];

const contributions = [
  ['Digital tools and pilots', 'Develop and pilot AI-assisted digital tools for funding discovery, proposal preparation and partner search, with user testing and evaluation.'],
  ['Partnership and project development', 'Connect complementary European and Korean organisations and contribute to concept notes, proposals and joint project planning.'],
  ['Stakeholder engagement', 'Support workshops, networking events, user feedback and dissemination activities.'],
  ['Education and EdTech', 'Develop and pilot digital learning tools, AI literacy workshops and educational activities with educators and learners.'],
];

export default function PIF() {
  const [shareStatus, setShareStatus] = useState('');
  const copyLink = async () => {
    try { await copyText(PAGE_URL); setShareStatus('Link copied'); }
    catch { setShareStatus('Could not copy. Copy the page address from your browser.'); }
  };
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO title="Partner Information Form | InsightMatches" description="InsightMatches company profile, expertise and potential contributions to research and innovation consortia." canonical="/pif" />
      <div className="print:hidden"><Navbar /></div>
      <main className="mx-auto max-w-4xl px-5 pb-16 pt-28 print:pt-0" id="pif">
        <header className="border-b border-border pb-8 mb-8">
          <p className="text-primary font-semibold mb-3">InsightMatches · Partner profile</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5">Partner Information Form</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Connecting research ideas, funding opportunities and partners across Europe and South Korea.</p>
          <div className="mt-6 print:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild><button type="button" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-3"><Share2 size={18} aria-hidden="true" />Share<ChevronDown size={16} aria-hidden="true" /></button></DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="min-w-56 print:hidden">
                <DropdownMenuItem onSelect={copyLink}>Copy page link</DropdownMenuItem>
                <DropdownMenuItem asChild><a href={`mailto:?subject=${encodeURIComponent('InsightMatches partner profile')}&body=${encodeURIComponent(PAGE_URL)}`}>Share by email</a></DropdownMenuItem>
                <DropdownMenuItem asChild><a href="/downloads/InsightMatches-PIF.pdf" download>Download Korean profile (PDF)</a></DropdownMenuItem>
                <DropdownMenuItem asChild><a href="/downloads/InsightMatches-PIF.docx" download>Download Korean profile (Word)</a></DropdownMenuItem>
                <DropdownMenuItem onSelect={() => window.setTimeout(() => window.print(), 0)}>Print / Save as PDF</DropdownMenuItem>
                <DropdownMenuItem asChild><a href="mailto:info@insightmatches.com">Discuss a partnership</a></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <span role="status" className="ml-3 text-sm text-muted-foreground">{shareStatus}</span>
          </div>
        </header>
        <section className="mb-10" aria-labelledby="organisation">
          <h2 id="organisation" className="text-2xl font-semibold mb-4">South Korea: organisation and registration</h2>
          <dl className="divide-y divide-border border border-border rounded-xl overflow-hidden">
            {details.map(([label, value]) => <div key={label} className="grid sm:grid-cols-2 gap-1 p-4"><dt className="text-muted-foreground">{label}</dt><dd className="font-medium break-words">{value}</dd></div>)}
          </dl>
          <p className="text-sm text-muted-foreground mt-3">This profile concerns the Korean company. Please contact us for the registered address and documentation required for your application.</p>
        <CopySection section="organisation" />
        </section>
        <section className="mb-10" aria-labelledby="registration">
          <h2 id="registration" className="text-2xl font-semibold mb-4">Additional registration information</h2>
          <div className="border border-border rounded-xl p-5 mb-4">
            <h3 className="font-semibold mb-2">France registration</h3>
            <dl><dt className="text-muted-foreground">France PIC</dt><dd className="font-medium">877195833</dd></dl>
            <p className="mt-3 text-sm text-muted-foreground">This is a separate registration from the Korean company profiled above. Confirm the participating legal entity with us before using a PIC in a proposal.</p>
          </div>
          <div className="border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-2">Organisation Identifier (OID)</h3>
            <p className="font-medium">E10374518</p>
            <p className="mt-3 text-sm text-muted-foreground">Contact us to confirm the associated legal entity and the identifier required for your application.</p>
          </div>
          <p className="mt-4 text-muted-foreground">A Participant Identification Code (PIC) identifies an organisation in EU funding programmes. The Korean and French PICs are not interchangeable.</p>
          <CopySection section="registration" />
        </section>
        <section className="mb-10" aria-labelledby="activities">
          <h2 id="activities" className="text-2xl font-semibold mb-4">Activities and expertise</h2>
          <p className="leading-relaxed">InsightMatches develops an AI-assisted platform to help researchers, startups and organisations discover funding opportunities, prepare concept notes and find potential project partners. Our work combines software development, proposal support and international collaboration.</p>
        <CopySection section="activities" />
        </section>
        <section className="mb-10" aria-labelledby="contributions">
          <h2 id="contributions" className="text-2xl font-semibold mb-2">Potential consortium contributions</h2>
          <p className="text-muted-foreground mb-5">Roles and deliverables are agreed for each project.</p>
          <div className="grid sm:grid-cols-2 gap-4">{contributions.map(([title, body]) => <article key={title} className="border border-border rounded-xl p-5 break-inside-avoid"><h3 className="font-semibold mb-2">{title}</h3><p className="text-muted-foreground leading-relaxed">{body}</p></article>)}</div>
        <CopySection section="contributions" />
        </section>
        <section className="mb-10" aria-labelledby="experience">
          <h2 id="experience" className="text-2xl font-semibold mb-4">Relevant experience</h2>
          <p className="leading-relaxed">Our ongoing activities include developing the InsightMatches platform, collecting pilot-user feedback and supporting research funding and partner discovery. These activities are distinct from participation in funded consortium projects.</p>
          <p className="leading-relaxed mt-3">Project-specific references and team biographies can be supplied when discussing a proposed role.</p>
        <CopySection section="experience" />
        </section>
        <section className="border-t border-border pt-7" aria-labelledby="contact">
          <h2 id="contact" className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="font-semibold">Paul Thomas Conversy</p><p className="text-muted-foreground mb-3">Founder and CEO · Partnership enquiries</p>
          <a className="text-primary underline break-all" href="mailto:info@insightmatches.com">info@insightmatches.com</a>
          <p className="mt-2">www.insightmatches.com/pif</p>
          <div className="flex gap-5 mt-5 print:hidden"><a className="underline" href="#registration">Registration information</a><Link className="underline" to="/about/gep">Gender Equality Plan</Link></div>
          <p className="text-sm text-muted-foreground mt-6">Updated 17 December 2026</p>
        <CopySection section="contact" />
        </section>
      </main>
      <div className="print:hidden"><Footer /></div>
      <style>{`@media print { @page { size: A4; margin: 16mm; } [aria-label="Platform demo"] { display: none !important; } #pif { font-size: 10pt; padding-bottom: 0; } #pif header { padding-bottom: 12px; margin-bottom: 16px; } #pif h1 { font-size: 24pt; } #pif h2 { font-size: 15pt; } #pif section { margin-bottom: 18px; } #pif dl > div { padding: 6px 10px; } #pif article { padding: 10px; } #pif section[aria-labelledby="contact"] { break-inside: avoid; } body, #pif { background: white !important; color: black !important; } #pif p, #pif dt { color: #333 !important; } #pif h2, #pif h3 { break-after: avoid; } #pif a { color: black !important; } }`}</style>
    </div>
  );
}
