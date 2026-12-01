import Image from "next/image";
import Link from "next/link";
import styles from "./field-trail.module.css";

const path = "/work/field-and-trail";
const screens = [
  { name: "home", title: "Home", alt: "Field & Trail homepage with featured outdoor gear" },
  { name: "shop", title: "Shop", alt: "Product catalog with category filters and gear cards" },
  { name: "detail", title: "Product", alt: "Alpine Daypack product page with price and bag controls" },
  { name: "mobile", title: "Mobile", alt: "Everyday Runner product page on a phone" },
];

export function FieldTrailShowcase({ view, walkthroughUrl }: { view?: string; walkthroughUrl: string }) {
  const watch = view === "demo";
  const browse = view === "website";
  return (
    <article className={styles.shell}>
      <Link className={styles.back} href={watch || browse ? path : "/work"}>
        ← {watch || browse ? "Field & Trail" : "All work"}
      </Link>
      <div className={styles.heading}>
        <span>OUTDOOR GEAR STOREFRONT</span>
        <h1>{watch ? "Watch the demo." : browse ? "Explore the store." : "Field & Trail."}</h1>
      </div>
      {watch ? (
        <>
          <p>Follow one shopper from a chat search to a paid Razorpay test order.</p>
          <video className={styles.media} controls playsInline preload="metadata" poster="/work/field-trail-home.webp" src={walkthroughUrl} />
        </>
      ) : browse ? (
        <>
          <p>Browse screenshots of the homepage, catalog, product page, and mobile storefront.</p>
          <nav className={styles.tabs} aria-label="Storefront pages">
            {screens.map(({ name, title }) => <a key={name} href={`#preview-${name}`}>{title}</a>)}
          </nav>
          {screens.map(({ name, title, alt }) => (
            <figure key={name} id={`preview-${name}`} className={name === "mobile" ? styles.mobile : styles.screen}>
              <figcaption>{title}</figcaption>
              <Image className={styles.media} src={`/work/field-trail-${name}.webp`} alt={alt} width={name === "mobile" ? 546 : 1500} height={name === "mobile" ? 1092 : 938} sizes={name === "mobile" ? "360px" : "(max-width: 760px) 95vw, 1080px"} />
            </figure>
          ))}
        </>
      ) : (
        <>
          <p>Explore the storefront or follow an order from chat to checkout.</p>
          <div className={styles.choices}>
            <Link href={`${path}?view=demo`}>
              <strong>Watch Demo <span aria-hidden="true">↗</span></strong>
              <small>44 seconds · Chat to paid test order</small>
            </Link>
            <Link href={`${path}?view=website`}>
              <strong>See Website <span aria-hidden="true">↗</span></strong>
              <small>Storefront preview · Desktop and mobile</small>
            </Link>
          </div>
          <Image className={styles.media} src="/work/field-trail-home.webp" alt={screens[0].alt} width={1500} height={938} sizes="(max-width: 760px) 95vw, 1080px" priority />
        </>
      )}
    </article>
  );
}
