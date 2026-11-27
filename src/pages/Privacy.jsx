import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import Footer from '@/components/Footer';

const SECTIONS = [
  { h: '1. Inleiding', p: 'Rubix Studios hecht veel waar aan jouw privacy. In dit privacybeleid leggen we uit welke persoonsgegevens we verzamelen, waarom we dat doen en hoe we ermee omgaan.' },
  { h: '2. Welke gegevens we verwerken', p: 'Via het contactformulier kunnen we je voor- en achternaam, e-mailadres, telefoonnummer, je vraag en een eventueel geüpload bestand verwerken. Deze gegevens gebruiken we uitsluitend om contact met je op te nemen en je aanvraag te beantwoorden.' },
  { h: '3. Rechtsgrond', p: 'De verwerking vindt plaats op basis van jouw toestemming bij het insturen van het formulier, en om de overeenkomst van opdracht uit te voeren of voor te bereiden.' },
  { h: '4. Bewaartermijn', p: 'We bewaren je gegevens niet langer dan nodig is voor het doel waarvoor ze zijn verzameld, of langer wettelijk verplicht is.' },
  { h: '5. Delen met derden', p: 'Rubix Studios verkoopt je gegevens niet. We delen gegevens uitsluitend met verwerkers (zoals onze hostingpartij) die nodig zijn om de dienst te leveren, onder een verwerkersovereenkomst.' },
  { h: '6. Beveiliging', p: 'We nemen passende technische en organisatorische maatregelen om je gegevens te beschermen tegen verlies of onrechtmatige toegang.' },
  { h: '7. Jouw rechten', p: 'Je hebt het recht op inzage, rectificatie, verwijdering, bezwaar en beperking van de verwerking. Vragen of verzoeken kun je richten aan contact@rubixstudios.nl.' },
  { h: '8. Contactgegevens', p: 'Rubix Studios is verantwoordelijk voor de gegevensverwerking. Voor vragen over privacy mail je naar contact@rubixstudios.nl.' },
];

export default function Privacy() {
  return (
    <div className="relative min-h-screen bg-[#FAFBFF] text-[#0A0A14]">
      <Seo titleKey="privacy" path="/privacybeleid" />
      <RubixNav solid />
      <main id="main" className="mx-auto max-w-3xl px-4 sm:px-6 pt-32 pb-20">
        <a href="/#top" className="inline-flex items-center gap-2 font-mono-tech text-sm text-[#0A0A14]/60 hover:text-brand transition-colors mb-6">
          <ArrowLeft size={16} /> Terug naar de site
        </a>
        <span className="block font-mono-tech text-xs uppercase tracking-[0.2em] text-[#3457B8]">Juridisch</span>
        <h1 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14]">Privacybeleid</h1>
        <p className="mt-3 text-[#0A0A14]/50 font-mono-tech text-sm">Laatst bijgewerkt: juli 2026</p>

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