import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "../../../components/Button";
import darkLogo from "../../../assets/logos/Sindh Stationers Logo (Dark).svg";
import styles from "./product-page.module.css";
import { productPages, productSlugs } from "../product-data";

const siteUrl = "https://sindhstationers.com";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = productPages[slug];

  if (!product) return {};

  const canonical = `${siteUrl}/products/${slug}`;

  return {
    title: product.title,
    description: product.description,
    alternates: { canonical },
    openGraph: {
      title: product.title,
      description: product.description,
      url: canonical,
      siteName: "Sindh Stationers",
      locale: "en_PK",
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, type: "image/jpeg" }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = productPages[slug];

  if (!product) notFound();

  const relatedProducts = product.related
    .map((relatedSlug) => productPages[relatedSlug])
    .filter(Boolean);
  const whatsappMessage = `Assalam o Alaikum, mujhe ${product.name} ka current price aur available sizes maloom karne hain.`;
  const whatsappLink = `https://wa.me/923002279528?text=${encodeURIComponent(whatsappMessage)}`;
  const canonical = `${siteUrl}/products/${slug}`;
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/#products` },
      { "@type": "ListItem", position: 3, name: product.name, item: canonical },
    ],
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c"),
        }}
      />
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Sindh Stationers home">
          <Image
            src={darkLogo}
            alt="Sindh Stationers"
            width={183}
            height={48}
            priority
          />
        </Link>
        <Link className={styles.headerLink} href="/#products">All Products</Link>
      </header>

      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#products">Products</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <section className={styles.product}>
          <div className={styles.imageFrame}>
            <Image
              className={styles.image}
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
          <div className={styles.content}>
            <p className={styles.eyebrow}>PACKAGING SUPPLIES · KARACHI</p>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.intro}>{product.summary}</p>
            <div className={styles.variants}>
              <span>Options and sizes</span>
              <p>{product.variants}</p>
            </div>

            <Button className={styles.cta} href={whatsappLink} variant="forest" external>
              Ask Current Price on WhatsApp
            </Button>
            <p className={styles.location}>Sindh Stationers supplies customers across Karachi, Pakistan.</p>
          </div>
        </section>

        <section className={styles.details} aria-label={`${product.name} details`}>
          <article>
            <h2>Product Overview</h2>
            <p>{product.overview}</p>
          </article>
          <article>
            <h2>Common Uses</h2>
            <p>{product.uses}</p>
          </article>
          <article>
            <h2>Options and Sizes</h2>
            <p>{product.variants}</p>
          </article>
          <article>
            <h2>Ordering in Karachi</h2>
            <p>
              Ask for the current price on WhatsApp. Single rolls and cartons are available, with no minimum order. Delivery charges depend on the delivery area.
            </p>
          </article>
        </section>

        <section className={styles.related} aria-labelledby="related-products-heading">
          <div>
            <p className={styles.eyebrow}>EXPLORE MORE</p>
            <h2 id="related-products-heading">Related products</h2>
          </div>
          <ul>
            {relatedProducts.map((related) => (
              <li key={related.slug}>
                <Link href={`/products/${related.slug}`}>{related.name}</Link>
              </li>
            ))}
          </ul>
          <Link className={styles.backLink} href="/#products">
            Browse all packing tape and packaging supplies
          </Link>
        </section>
      </div>

      <footer className={styles.footer}>
        <Link href="/">Sindh Stationers</Link>
        <span>Packing tape supplier in Karachi</span>
        <a href="https://wa.me/923002279528">WhatsApp +92 300 2279528</a>
      </footer>
    </main>
  );
}
