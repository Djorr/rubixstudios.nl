import { Link, useLocation } from 'react-router-dom';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ink text-white">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="space-y-2">
          <h1 className="font-display text-7xl font-bold text-white/25">404</h1>
          <div className="h-0.5 w-16 bg-[#FF0055] mx-auto" />
        </div>
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-white">Pagina niet gevonden</h2>
          <p className="text-white/60 leading-relaxed text-sm">
            De pagina <span className="font-mono-tech text-white/85">/{pageName}</span> bestaat niet of is verplaatst.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 font-mono-tech text-xs font-bold text-white bg-[#FF0055] rounded-full hover:bg-[#ff1f6e] transition-colors glow-pink"
          >
            Terug naar home
          </Link>
        </div>
      </div>
    </div>
  );
}
