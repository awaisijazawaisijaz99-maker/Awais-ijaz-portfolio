
import "./globals.css";
import Navbar from "@/components/Navbar";
import Script from "next/script";

export const metadata = {
  title: "Awais Ijaz | Frontend Developer",
  description: "Portfolio of Awais Ijaz, a frontend developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Script id="reset-scroll-on-refresh" strategy="beforeInteractive">
          {`(() => {
            const navigation = performance.getEntriesByType("navigation")[0];
            if (navigation?.type === "reload") {
              history.scrollRestoration = "manual";
              if (window.location.pathname !== "/") {
                window.location.replace("/");
              } else {
                window.addEventListener("pageshow", () => window.scrollTo(0, 0), { once: true });
              }
            }
          })();`}
        </Script>
        <style>{`
          .hero-nav{position:fixed;z-index:1000;inset:0 0 auto;width:100%;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.9rem clamp(1.25rem,7vw,7.5rem);box-sizing:border-box;background:#03141f;border-bottom:1px solid rgba(148,163,184,.14);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
          .hero-nav .nav-logo{flex-shrink:0;color:#fff;font-size:1.6rem;font-weight:800}.hero-nav .nav-logo h1{margin:0;font:inherit}
          .hero-nav .nav-links,.hero-nav .nav-actions{display:flex;align-items:center}.hero-nav .nav-links{gap:2rem}.hero-nav .nav-actions{gap:1.25rem}
          .hero-nav .nav-link{position:relative;display:inline-flex;align-items:center;min-height:40px;padding:0 .25rem;border-radius:6px;color:#cbd5e1;text-decoration:none;font-size:.95rem;font-weight:500;transition:color .2s,background .2s,box-shadow .2s,text-shadow .2s,transform .2s ease}
          .hero-nav .nav-link.active,.hero-nav .nav-link:hover{color:#13bdf2;text-shadow:0 0 12px rgba(19,189,242,.7);background:rgba(19,189,242,.07);box-shadow:0 0 16px rgba(19,189,242,.18)}.hero-nav .nav-link:hover{transform:scale(1.08);box-shadow:0 0 20px rgba(19,189,242,.38)}
          .hero-nav .nav-link.active:after{content:"";position:absolute;right:.25rem;bottom:1px;left:.25rem;height:2px;border-radius:999px;background:#13bdf2;box-shadow:0 0 10px rgba(19,189,242,.8)}
          .hero-nav .download-btn{display:inline-flex;align-items:center;gap:.5rem;white-space:nowrap}.hero-nav .download-icon{display:block;width:15px;height:15px;flex:0 0 15px}.hero-nav .mobile-cv,.hero-nav .mobile-toggle{display:none}
          .hero-wrapper{min-height:100vh;min-height:100svh;width:100%;display:flex;align-items:stretch;justify-content:stretch;padding:0;box-sizing:border-box;background:radial-gradient(ellipse at 18% 45%,rgba(0,107,153,.35),transparent 35%),radial-gradient(ellipse at 87% 8%,rgba(0,137,181,.22),transparent 32%),linear-gradient(125deg,#03141f 0%,#061b2a 52%,#03131f 100%);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}
          .hero-card{position:relative;display:flex;flex-direction:column;justify-content:space-between;width:100%;max-width:none;min-height:100vh;min-height:100svh;padding:2rem clamp(1.25rem,7vw,7.5rem) clamp(1rem,3vh,2rem);box-sizing:border-box;background:radial-gradient(ellipse at 20% 48%,rgba(0,125,172,.12),transparent 36%),linear-gradient(125deg,rgba(4,19,29,.2),rgba(5,19,29,.06))}
          .hero-main{display:flex;flex:1;min-height:0;align-items:center;justify-content:space-between;gap:clamp(2rem,7vw,7rem);padding:clamp(1rem,3vh,2rem) 0}
          .hero-portrait-column{flex:1;display:flex;justify-content:center;align-items:center;min-width:0}.blob-stage{position:relative;width:clamp(380px,min(54vw,84vh),800px);aspect-ratio:472/395;--portrait-left:26.5%;--portrait-top:13.9%;--portrait-width:47%}
          .blob-defs{position:absolute;width:0;height:0}.blob-art{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.blob-art-back{z-index:1}.blob-art-outline{z-index:2}
          .blob-portrait-clip{position:absolute;inset:0;z-index:3;-webkit-clip-path:url(#portrait-clip);clip-path:url(#portrait-clip)}.blob-portrait-mask{position:absolute;left:var(--portrait-left);top:var(--portrait-top);width:var(--portrait-width)}.hero-portrait-img{display:block;width:100%;height:auto}
          .hero-copy{flex:1.25;min-width:0;color:#fff}.hero-stats{display:grid;grid-template-columns:repeat(4,1fr);padding-top:clamp(1rem,2.5vh,1.75rem)}.hero-stat{display:flex;align-items:center;gap:.85rem;padding:0 .55rem;border-right:1px solid rgba(255,255,255,.15)}.hero-stat:last-child{border-right:none}
          @media (min-width:901px) and (max-width:1200px){.hero-card{padding-right:3rem;padding-left:3rem}.hero-main{gap:2.5rem}.blob-stage{width:clamp(360px,min(56vw,78vh),680px)}}
          @media (max-width:900px){.hero-nav{padding:.85rem 5%}.hero-nav .nav-links{display:none;position:absolute;top:100%;left:0;right:0;width:100%;max-height:calc(100vh - 70px);overflow-y:auto;flex-direction:column;align-items:stretch;gap:0;padding:15px 5% 20px;box-sizing:border-box;background:#03141f;border-top:1px solid rgba(19,189,242,.2);z-index:1001}.hero-nav .nav-links.open{display:flex}.hero-nav .nav-link{display:block;width:100%;padding:15px 14px}.hero-nav .nav-link.active:after{right:auto;bottom:5px;left:14px;width:28px}.hero-nav .desktop-cv{display:none}.hero-nav .mobile-cv{display:inline-flex;align-self:flex-start;margin:12px 8px 5px}.hero-nav .mobile-toggle{width:42px;height:42px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;background:rgba(19,189,242,.1);border:1px solid rgba(19,189,242,.35);border-radius:9px}.hero-nav .mobile-toggle span{width:20px;height:2px;background:#13bdf2;border-radius:5px}.hero-portrait-column,.hero-copy{width:100%;min-width:0}.hero-card{padding:2rem clamp(1.5rem,5vw,3rem) 1.5rem}.hero-main{flex-direction:column;text-align:center;gap:2.5rem}.hero-copy{display:flex;flex-direction:column;align-items:center}.hero-socials,.hero-buttons{justify-content:center}.blob-stage{width:min(100%,680px)}}
          @media (max-width:768px){.hero-stats{grid-template-columns:repeat(2,1fr);row-gap:1.25rem}.hero-stat:nth-child(2){border-right:none}}
          @media (max-width:480px){.hero-nav{padding:.75rem 1rem}.hero-nav .nav-logo{font-size:1.4rem}.hero-nav .nav-actions{gap:.8rem}.hero-nav .nav-links{padding:12px 1rem 20px;max-height:calc(100dvh - 65px)}.hero-wrapper{min-height:100svh}.hero-card{padding:1.25rem 1rem 1.25rem}.blob-stage{width:min(100%,480px)}.hero-title{font-size:2.1rem}.hero-stats{grid-template-columns:1fr}.hero-stat{border-right:none;justify-content:center}}
        `}</style>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
