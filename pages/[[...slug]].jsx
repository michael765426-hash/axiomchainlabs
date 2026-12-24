import fs from "fs";
import path from "path";
import Script from "next/script";
import Head from "next/head";

export default function AxiomChainLabs({ body, title }) {
  return (
    <>
      <Head>
        <title>{title}</title>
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
        <link rel="stylesheet" href="/css/site.css?v=49" />
        <script src="https://cdn.tailwindcss.com"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `tailwind.config = {theme:{extend:{colors:{ink:"#0B0F19",panel:"#121822",silver:"#E8EDF4",mute:"#A8B3C4",faint:"#8B97A8",teal:"#3DDCB4",brass:"#C6A56A"},fontFamily:{sans:["Figtree","Segoe UI","sans-serif"],serif:["Instrument Serif","Georgia","serif"],mono:["IBM Plex Mono","ui-monospace","monospace"]},maxWidth:{page:"1120px"}}}};`,
          }}
        />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: body }} />
      <Script src="/js/app.js?v=59" strategy="afterInteractive" />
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
      ...Object.keys(ROLES).map((role) => ({ params: { slug: ["careers", role] } })),
    ],
    fallback: "blocking",
  };
}

// One link per open role: /careers/<slug> opens the careers page on that role.
const ROLES = {
  "smart-contract-engineer-6070": "Smart Contract Engineer",
  "frontend-engineer-7925": "Frontend Engineer",
  "backend-engineer-3638": "Backend Engineer",
  "rust-engineer-3830": "Rust Engineer",
  "devops-engineer-1155": "DevOps Engineer",
  "ui-ux-designer-8127": "UI/UX Designer",
  "marketing-manager-8748": "Marketing Manager",
};

const ROUTES = {
  "/": "page-home",
  "/about": "page-about",
  "/production": "page-production",
  "/careers": "page-careers",
  "/contact": "page-contact",
};

const TITLES = {
  "/": "AxiomChainLabs — Engineering Flawless Blockchain Infrastructure",
  "/about": "About & selected work — AxiomChainLabs",
  "/production": "Axiom LedgerMatrix — AxiomChainLabs",
  "/careers": "Careers — AxiomChainLabs",
  "/contact": "Contact — AxiomChainLabs",
};

function showRoute(body, route) {
  const roleMatch = /^\/careers\/([a-z0-9-]+)$/.exec(route);
  if (roleMatch && ROLES[roleMatch[1]]) route = "/careers";
  const target = ROUTES[route] || "page-missing";
  let out = body.replace(/<article id="(page-[a-z]+)" class="page"([^>]*)>/g, (tag, id, rest) => {
    const attrs = rest.replace(/\s+hidden(?=\s|$)/g, "");
    return `<article id="${id}" class="page"${attrs}${id === target ? "" : " hidden"}>`;
  });
  if (ROUTES[route]) {
    out = out.replace(
      new RegExp(`class="nav-link" href="${route}" data-nav="${route}"`, "g"),
      `class="nav-link is-active" href="${route}" data-nav="${route}" aria-current="page"`
    );
  }
  return out;
}

export async function getStaticProps({ params }) {
  const htmlPath = path.join(process.cwd(), "static-source", "index.html");
  const html = fs.readFileSync(htmlPath, "utf8");
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const route = "/" + ((params && params.slug) || []).join("/");
  const roleMatch = /^\/careers\/([a-z0-9-]+)$/.exec(route);
  const roleName = roleMatch ? ROLES[roleMatch[1]] : null;

  return {
    props: {
      body: showRoute(bodyMatch ? bodyMatch[1] : "", route),
      title: roleName
        ? roleName + " — Careers — AxiomChainLabs"
        : TITLES[route] || "Page not found — AxiomChainLabs",
    },
  };
}
