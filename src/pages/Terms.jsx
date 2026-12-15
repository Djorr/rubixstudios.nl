import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import Footer from '@/components/Footer';

const SECTIONS = [
  { h: 'Artikel 1: Definities', p: 'In deze voorwaarden wordt verstaan onder "Rubix Studios" de onderneming die deze algemene voorwaarden hanteert en diensten levert op het gebied van branding, webontwikkeling, maatwerksoftware, AI-agents en automatisering. "Opdrachtgever" is de natuurlijke persoon of rechtspersoon die een opdracht aan Rubix Studios verstrekt.' },
  { h: 'Artikel 2: Toepasselijkheid', p: 'Deze voorwaarden zijn van toepassing op elke offerte, aanbieding en overeenkomst tussen Rubix Studios en de opdrachtgever, tenzij partijen uitdrukkelijk en schriftelijk anders zijn overeengekomen.' },
  { h: 'Artikel 3: Offertes en totstandkoming', p: 'Alle offertes van Rubix Studios zijn vrijblijvend. Een overeenkomst komt tot stand na schriftelijke of digitale bevestiging van de opdracht door de opdrachtgever, danwel door aanvaarding van de offerte.' },
  { h: 'Artikel 4: Uitvoering van de opdracht', p: 'Rubix Studios voert de opdracht naar beste inzicht en vermogen uit. Geleverde diensten zijn in principe maatwerk; de opdrachtgever zorgt tijdig voor de benodigde informatie en medewerking.' },
  { h: 'Artikel 5: Leveringstermijnen', p: 'Opgegeven termijnen zijn streeftermijnen en nooit fataal. Rubix Studios stelt de opdrachtgever zo spoedig mogelijk op de hoogte bij vertraging.' },
  { h: 'Artikel 6: Prijzen en betaling', p: 'Tenzij anders overeengekomen, zijn prijzen exclusief BTW. Betaling vindt plaats volgens de in de offerte overeengekomen termijnen. Bij wanbetaling kan wettelijke rente in rekening worden gebracht.' },
  { h: 'Artikel 7: Intellectueel eigendom', p: 'Tenzij uitdrukkelijk anders is overeengekomen, behoudt Rubix Studios de auteursrechten en overige intellectuele eigendomsrechten op ontwerpen, code en materialen. Gebruik door de opdrachtgever is beperkt tot het overeengekomen doel.' },
  { h: 'Artikel 8: Aansprakelijkheid', p: 'Rubix Studios is niet aansprakelijk voor indirecte schade of gevolgschade. De aansprakelijkheid is per gebeurtenis beperkt tot het factuurbedrag van de betreffende opdracht.' },
  { h: 'Artikel 9: Opzegging', p: 'Beide partijen kunnen de overeenkomst schriftelijk opzeggen indien de andere partij toerekenbaar in verzuim is, na voorafgaande ingebrekestelling.' },
  { h: 'Artikel 10: Wijziging van voorwaarden', p: 'Rubix Studios behoudt zich het recht voor deze voorwaarden te wijzigen. De meest actuele versie is steeds van toepassing en wordt op de website gepubliceerd.' },
  { h: 'Artikel 11: Toepasselijk recht', p: 'Op alle overeenkomsten is Nederlands recht van toepassing. Geschillen worden voorgelegd aan de bevoegde Nederlandse rechter.' },
];

export default function Terms() {
  return (
    <div className="relative min-h-screen bg-[#FAFBFF] text-[#0A0A14]">
      <Seo titleKey="terms" path="/algemene-voorwaarden" />
      <RubixNav />
      <main id="main" className="mx-auto max-w-3xl px-4 sm:px-6 pt-32 pb-20">
        <a href="/" className="inline-flex items-center gap-2 font-mono-tech text-sm text-[#0A0A14]/60 hover:text-[#FF0055] transition-colors mb-6">
          <ArrowLeft size={16} /> Terug naar de site
        </a>
        <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">// Juridisch</span>
        <h1 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14]">Algemene voorwaarden</h1>
        <p className="mt-3 text-[#0A0A14]/50 font-mono-tech text-sm">Laatst bijgewerkt: december 2026</p>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.h}>
              <h2 className="font-display font-bold text-xl text-[#0A0A14]">{s.h}</h2>
              <p className="mt-2 text-[#0A0A14]/65 leading-relaxed">{s.p}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}