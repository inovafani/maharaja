import Script from "next/script";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "wistia-player": React.HTMLAttributes<HTMLElement> & { "media-id": string; aspect: string };
    }
  }
}

/** Same Wistia web component the Webflow page embeds. */
export function Wistia({ id, aspect, className }: { id: string; aspect: string; className: string }) {
  return (
    <div className={className}>
      <Script src="https://fast.wistia.com/player.js" />
      <Script src={`https://fast.wistia.com/embed/${id}.js`} type="module" />
      <wistia-player media-id={id} aspect={aspect} />
    </div>
  );
}
