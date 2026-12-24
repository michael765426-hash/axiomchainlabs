import fs from "fs";
import path from "path";
import Script from "next/script";
import Head from "next/head";

export default function AxiomChainLabs({ body }) {
  return (
    <>
      <Head>
        <title>AxiomChainLabs - Engineering Flawless Blockchain Infrastructure</title>
        <meta name="description" content="AxiomChainLabs is a United States blockchain engineering company. The team is global." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0B0F19" />
        <link rel="icon" href="/favicon.svg?v=10" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Outfit:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/css/site.css?v=40" />
        <script src="https://cdn.tailwindcss.com"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `tailwind.config = {theme:{extend:{colors:{ink:"#0B0F19",panel:"#121822",silver:"#E8EDF4",mute:"#A8B3C4",faint:"#8B97A8",teal:"#3DDCB4",brass:"#C6A56A"},fontFamily:{sans:["Figtree","Segoe UI","sans-serif"],serif:["Instrument Serif","Georgia","serif"],mono:["IBM Plex Mono","ui-monospace","monospace"]},maxWidth:{page:"1120px"}}}};`,
          }}
        />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: body }} />
      <Script src="/js/app.js?v=45" strategy="afterInteractive" />
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: [
      { params: { slug: [] } },
      { params: { slug: ["about"] } },
      { params: { slug: ["production"] } },
      { params: { slug: ["careers"] } },
      { params: { slug: ["contact"] } },
    ],
    fallback: "blocking",
  };
}

export async function getStaticProps() {
  const htmlPath = path.join(process.cwd(), "static-source", "index.html");
  const html = fs.readFileSync(htmlPath, "utf8");
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);

  return {
    props: {
      body: bodyMatch ? bodyMatch[1] : "",
    },
  };
}
