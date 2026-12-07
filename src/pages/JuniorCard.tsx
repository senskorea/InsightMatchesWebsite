import { useEffect, useState } from "react";
import { Contact, Download, Globe, Mail, MapPin, QrCode } from "lucide-react";
import QRCode from "qrcode";
import SEO from "@/components/SEO";

const PHONE = "+821043793523";
const EMAIL = "team@insightmatches.com";
const PROFILE_URL = "https://insightmatches.com/junior";
const PHOTO = "/deck-assets/team-junior-illustrated-v1.png";

const VCARD = `BEGIN:VCARD
VERSION:3.0
N:Mukenze;Junior;;;
FN:Junior Mukenze
ORG:InsightMatches
TITLE:AI Engineering Lead
TEL;TYPE=CELL:+82 10 4379 3523
EMAIL;TYPE=INTERNET:team@insightmatches.com
URL:https://insightmatches.com
ADR;TYPE=WORK:;;;Paris / Seoul / Busan;;;
END:VCARD`.replace(/\n/g, "\r\n") + "\r\n";

const Tile = ({ href, icon, title, label }: { href: string; icon: React.ReactNode; title: string; label: string }) => (
  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="flex min-h-[116px] flex-col justify-between rounded-[1.35rem] border-2 border-neutral-200/80 bg-white p-4 shadow-sm transition-all hover:bg-neutral-50 active:scale-[0.97]">
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600">{icon}</div>
    <div className="mt-3 text-left"><span className="block text-sm font-bold leading-tight text-neutral-900">{title}</span><span className="mt-0.5 block truncate text-xs text-neutral-500">{label}</span></div>
  </a>
);

const JuniorCard = () => {
  const [qrDataUrl, setQrDataUrl] = useState("");
  useEffect(() => { QRCode.toDataURL(PROFILE_URL, { width: 320, margin: 2 }).then(setQrDataUrl).catch(console.error); }, []);
  const saveContact = () => { const url = URL.createObjectURL(new Blob([VCARD], { type: "text/vcard;charset=utf-8" })); const a = document.createElement("a"); a.href = url; a.download = "Junior-Mukenze.vcf"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  return (
    <div className="min-h-screen bg-neutral-50 px-4 py-4 font-inter text-neutral-900 sm:p-6">
      <SEO title="Junior Mukenze — AI Engineering Lead, InsightMatches" description="Junior Mukenze, AI Engineering Lead at InsightMatches." />
      <main className="mx-auto flex w-full max-w-md flex-col pt-4 pb-8">
        <div className="text-center">
          <img src={PHOTO} alt="Junior Mukenze" className="mx-auto h-[7.5rem] w-[7.5rem] rounded-full border-2 border-white object-cover object-top shadow-md ring-1 ring-neutral-200 sm:h-[8.75rem] sm:w-[8.75rem]" />
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">Junior Mukenze</h1>
          <p className="mx-auto mt-2 max-w-sm px-3 text-sm font-medium leading-snug text-neutral-600 sm:text-base">AI Engineering Lead at InsightMatches, working on AI architecture, semantic search and model evaluation.</p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400"><MapPin className="h-3.5 w-3.5" /><span>Paris · Seoul · Busan</span></div>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3">
          <Tile href="/junior/business-card/" icon={<Contact className="h-5 w-5" />} title="Business Card" label="English · 한국어" />
          <Tile href={`mailto:${EMAIL}`} icon={<Mail className="h-5 w-5" />} title="Email" label={EMAIL} />
          <Tile href={`https://wa.me/${PHONE.replace(/\D/g, "")}`} icon={<span className="text-xl">◉</span>} title="WhatsApp" label="Chat directly" />
          <Tile href="https://insightmatches.com" icon={<Globe className="h-5 w-5" />} title="InsightMatches" label="EU Grant Platform" />
          <button type="button" onClick={saveContact} className="flex min-h-[116px] flex-col justify-between rounded-[1.35rem] border-2 border-neutral-900 bg-neutral-900 p-4 text-left text-white shadow-sm transition-all hover:bg-black active:scale-[0.97]"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15"><Download className="h-5 w-5" /></div><div className="mt-3"><span className="block text-sm font-bold leading-tight">Save Contact</span><span className="mt-0.5 block truncate text-xs text-neutral-400">.vcf to Phone</span></div></button>
          <button type="button" onClick={() => qrDataUrl && window.open(PROFILE_URL, "_blank", "noopener,noreferrer")} className="flex min-h-[116px] flex-col justify-between rounded-[1.35rem] border-2 border-neutral-200/80 bg-white p-4 text-left shadow-sm transition-all hover:bg-neutral-50 active:scale-[0.97]"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-100"><QrCode className="h-5 w-5" /></div><div className="mt-3"><span className="block text-sm font-bold leading-tight">Open Profile</span><span className="mt-0.5 block truncate font-mono text-xs text-neutral-500">/junior</span></div></button>
        </div>
        <div className="mt-8 border-t border-neutral-200 pt-5 text-center text-xs text-neutral-400">InsightMatches Corp. · Paris · Seoul · Busan</div>
      </main>
      {qrDataUrl && <figure className="mx-auto max-w-md pb-8 text-center"><img src={qrDataUrl} alt="Scan to open Junior Mukenze’s contact page" className="mx-auto h-40 w-40 rounded-xl" /><figcaption className="mt-2 text-sm text-neutral-500">Scan to save Junior’s contact details</figcaption></figure>}
    </div>
  );
};

export default JuniorCard;
