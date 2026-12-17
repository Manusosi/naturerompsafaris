import { CONSENT_KEY } from '@/lib/public/cookie-consent';

// Keep the bootstrap in the initial HTML head for Clarity verification.
export function ClarityScript(): React.JSX.Element {
  return (
    <script
      id='microsoft-clarity'
      type='text/javascript'
      dangerouslySetInnerHTML={{
        __html: `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zu3pn5ah02");
(function(){
    var accepted = false;
    try { accepted = localStorage.getItem("${CONSENT_KEY}") === "accepted"; } catch {}
    window.clarity("consentv2", {
        ad_Storage: "denied",
        analytics_Storage: accepted ? "granted" : "denied"
    });
})();`
      }}
    />
  );
}
