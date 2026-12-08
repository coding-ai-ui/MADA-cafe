import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Asterisk,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Plus,
  Coffee,
  Sparkles,
  Gift,
  Heart,
  Search,
  X,
  Check,
  MapPin,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Leaf,
} from "lucide-react";
import { products, categories, findProduct } from "./data";
import type { Category } from "./data";
import { useStore } from "./store";
import {
  ProductCard,
  ProductImage,
  ProductConfiguration,
  Price,
  EmptyState,
  CartLines,
  Summary,
  BackLink,
  Magnetic,
} from "./components";
gsap.registerPlugin(ScrollTrigger);
export function HomePage() {
  const { t, lang } = useStore();
  const root = useRef<HTMLDivElement>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const [carouselEdges, setCarouselEdges] = useState({
    overflow: false,
    start: true,
    end: false,
  });
  useEffect(() => {
    const element = carousel.current;
    if (!element) return;
    let active = true;
    const update = () => {
      if (!active) return;
      const distance = Math.abs(element.scrollLeft);
      const maximum = element.scrollWidth - element.clientWidth;
      setCarouselEdges({
        overflow: maximum > 1,
        start: distance <= 4,
        end: distance >= maximum - 1,
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    document.fonts.ready.then(update);
    update();
    return () => {
      active = false;
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [lang]);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-copy .reveal-line span", {
          yPercent: 115,
          duration: 1.2,
          stagger: 0.12,
          ease: "power3.out",
        });
        gsap.to(".hero-parallax", {
          y: 55,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.utils.toArray<HTMLElement>(".scroll-reveal").forEach((el) =>
          gsap.from(el, {
            y: 28,
            opacity: 0.1,
            duration: 0.9,
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          }),
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={root}>
      <section
        className="hero"
        onPointerMove={(e) => {
          if (
            e.pointerType === "mouse" &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--mx",
              `${(e.clientX - r.left - r.width / 2) * 0.012}px`,
            );
            e.currentTarget.style.setProperty(
              "--my",
              `${(e.clientY - r.top - r.height / 2) * 0.018}px`,
            );
          }
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.setProperty("--mx", "0px");
          e.currentTarget.style.setProperty("--my", "0px");
        }}
      >
        <div className="hero-copy">
          <p className="eyebrow">
            <Asterisk className="small-star" size={22} aria-hidden="true" />
            {t("A little ritual. A lot of joy.", "طقس صغير. وفرح كبير.")}
          </p>
          <h1>
            <span className="reveal-line">
              <span>{t("Good Taste.", "مذاق رائع.")}</span>
            </span>
            <span className="reveal-line italic-line">
              <span>{t("Great Moments.", "لحظات أجمل.")}</span>
            </span>
          </h1>
          <p className="hero-description">
            {t(
              "Beautifully crafted coffee. Irresistible chocolate.",
              "قهوة مصنوعة بعناية. وشوكولاتة لا تُقاوم.",
            )}
            <br />
            {t(
              "Little things that make your day a little more you.",
              "تفاصيل صغيرة تجعل يومك أكثر شبهًا بك.",
            )}
          </p>
          <div className="hero-cta">
            <Link className="button" to="/shop">
              {t("Explore the Menu", "اكتشف القائمة")}
              <ArrowUpRight size={18} />
            </Link>
            <Link className="hero-story-link" to="/about">
              <span className="play-circle">
                <ArrowRight size={17} />
              </span>
              {t("The MADA story", "حكاية مدى")}
            </Link>
          </div>
          <div className="hero-footnote">
            <span className="tiny-coffee">
              <Coffee size={17} />
            </span>
            <span>
              {t(
                "Made with care. Meant to be enjoyed.",
                "صُنعت بعناية. لتستمتع بها.",
              )}
            </span>
            <span className="fine-line" />
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit" />
          <div className="hero-art-label">
            {t(
              "THE ART OF A LITTLE INDULGENCE",
              "فن الاستمتاع بالتفاصيل الصغيرة",
            )}
          </div>
          <div className="hero-parallax">
            <div className="hero-image-wrap">
              <img
                className="hero-image"
                src={`${import.meta.env.BASE_URL}images/hero.webp`}
                width="1536"
                height="1024"
                alt={t(
                  "Iced coffee, espresso, chocolate truffles and a golden croissant on a warm ivory table",
                  "قهوة مثلجة وإسبريسو وترافل شوكولاتة وكرواسون على طاولة عاجية",
                )}
              />
              <div className="steam" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <div className="hero-seal">
            <Sparkles size={20} />
            <span>{t("Savour the", "استمتع")}</span>
            <em>{t("little things", "بالتفاصيل")}</em>
            <span>— MADA —</span>
          </div>
          <Link to="/product/iced-spanish-latte" className="hero-product-label">
            <span>
              <small>{t("YOUR NEXT FAVOURITE", "مفضلك القادم")}</small>
              <strong>{t("Iced Spanish Latte", "لاتيه إسباني مثلج")}</strong>
              <Price value={28} />
            </span>
            <span className="label-arrow">
              <ArrowUpRight size={20} />
            </span>
          </Link>
          <span className="floating-bean bean-one" aria-hidden="true" />
          <span className="floating-bean bean-two" aria-hidden="true" />
          <span className="floating-chocolate" aria-hidden="true" />
        </div>
        <a
          className="scroll-hint"
          href="#favourites"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("favourites")
              ?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              });
          }}
        >
          <span>{t("SCROLL TO SAVOUR", "اكتشف المزيد")}</span>
          <ArrowDown size={13} />
        </a>
        <span className="hero-edition">
          01 / {t("EVERYDAY INDULGENCE", "متعة كل يوم")}
        </span>
      </section>
      <div className="values-strip">
        <span>
          <Coffee size={19} />
          {t("Coffee, with character", "قهوة بشخصية مميزة")}
        </span>
        <i>✦</i>
        <span>
          <Heart size={18} />
          {t("Chocolate, with love", "شوكولاتة بكل حب")}
        </span>
        <i>✦</i>
        <span>
          <Sparkles size={18} />
          {t("Moments, made memorable", "لحظات لا تُنسى")}
        </span>
        <i>✦</i>
        <span className="strip-end">
          {t("Always a good idea.", "دائمًا فكرة جميلة.")}
        </span>
      </div>
      <section className="categories-section section-pad">
        <div className="small-section-header">
          <p className="eyebrow">
            {t("FOLLOW YOUR CRAVINGS", "اتبع ما تشتهي")}
          </p>
          <div
            className="carousel-controls"
            style={{ display: carouselEdges.overflow ? "flex" : "none" }}
          >
            <button
              className="icon-button"
              onClick={() =>
                carousel.current?.scrollBy({
                  left: lang === "ar" ? 300 : -300,
                  behavior: "smooth",
                })
              }
              disabled={carouselEdges.start}
              aria-label={t("Previous categories", "الفئات السابقة")}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="icon-button"
              onClick={() =>
                carousel.current?.scrollBy({
                  left: lang === "ar" ? -300 : 300,
                  behavior: "smooth",
                })
              }
              disabled={carouselEdges.end}
              aria-label={t("Next categories", "الفئات التالية")}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        <div className="category-carousel" ref={carousel}>
          {categories.slice(1).map((c) => (
            <Link
              className="category-link"
              key={c.id}
              to={"/shop?category=" + c.id}
            >
              <ProductImage
                product={products.find((p) => p.image === c.image)!}
              />
              <span>
                {c.name[lang]}
                <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="featured section-pad" id="favourites">
        <div className="section-heading scroll-reveal">
          <div>
            <p className="eyebrow">
              {t("THE ONES YOU’LL COME BACK FOR", "نكهات ستعود من أجلها")}
            </p>
            <h2>
              {t("Meet your new", "اكتشف")}{" "}
              <em>{t("favourites.", "مفضلاتك.")}</em>
            </h2>
          </div>
          <Link className="text-link" to="/shop">
            {t("All the good things", "جميع الخيارات")}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="product-grid">
          {[products[0], products[3], products[2], products[5]].map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        <p className="catalog-note">
          {t(
            "A taste of what’s possible. Illustrative menu & pricing.",
            "تصوّر لما يمكن تقديمه. قائمة وأسعار توضيحية.",
          )}
        </p>
      </section>
      <section className="chocolate-story scroll-reveal">
        <div className="chocolate-visual">
          <ProductImage product={products[3]} />
          <span className="chocolate-vertical">
            {t("THE CHOCOLATE COLLECTION", "تشكيلة الشوكولاتة")}
          </span>
          <div className="round-stamp">
            {t("A LITTLE", "لحظة")}
            <Sparkles size={26} />
            {t("INDULGENCE", "دلال")}
          </div>
        </div>
        <div className="chocolate-copy">
          <p className="eyebrow">
            {t(
              "SOME THINGS ARE WORTH SLOWING DOWN FOR",
              "بعض الأشياء تستحق التمهّل",
            )}
          </p>
          <h2>
            {t("Life happens.", "الحياة تمضي.")}
            <br />
            <em>{t("Chocolate helps.", "والشوكولاتة تُسعد.")}</em>
          </h2>
          <p>
            {t(
              "Rich, delicate, and unapologetically indulgent. Discover a collection of Belgian-inspired chocolate moments, made for sharing. Or keeping all to yourself.",
              "غنية ورقيقة ومليئة بالدلال. اكتشف لحظات شوكولاتة مستوحاة من بلجيكا، للمشاركة أو للاستمتاع بها وحدك.",
            )}
          </p>
          <Link className="button light-button" to="/chocolate">
            {t("Discover the collection", "اكتشف التشكيلة")}
            <ArrowUpRight size={18} />
          </Link>
          <span className="script-note">
            {t("A little love in every bite.", "حب صغير في كل لقمة.")}
          </span>
        </div>
      </section>
      <section className="coffee-section section-pad">
        <div className="section-heading scroll-reveal">
          <div>
            <p className="eyebrow">
              {t("YOUR DAILY RITUAL, REIMAGINED", "طقسك اليومي، بروح جديدة")}
            </p>
            <h2>
              {t("But first,", "لكن أولًا،")}{" "}
              <em>{t("a good coffee.", "قهوة رائعة.")}</em>
            </h2>
          </div>
          <Link className="text-link" to="/shop?category=coffee">
            {t("Find your perfect cup", "اعثر على فنجانك")}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="coffee-grid">
          {products
            .filter((p) => p.category === "coffee")
            .map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
        </div>
      </section>
      <section className="moment-banner scroll-reveal">
        <Asterisk className="banner-star" size={65} aria-hidden="true" />
        <div>
          <p className="eyebrow">
            {t("A LITTLE SOMETHING, ON US", "شيء صغير، منّا لك")}
          </p>
          <h2>
            {t("Good moments.", "لحظات جميلة.")}{" "}
            <em>{t("Even better together.", "أجمل معًا.")}</em>
          </h2>
          <p>
            {t(
              "Make your demo bag a little sweeter with 10% off.",
              "اجعل حقيبتك التجريبية أحلى بخصم ١٠٪.",
            )}{" "}
            <span className="inline-code">MOMENTS10</span>
          </p>
        </div>
        <Link className="button outline-button" to="/offers">
          {t("Find your little perk", "اكتشف عرضك")}
          <ArrowUpRight size={18} />
        </Link>
      </section>
      <section className="brand-story section-pad scroll-reveal">
        <p className="eyebrow">
          {t("MORE THAN WHAT’S IN YOUR CUP", "أكثر مما في فنجانك")}
        </p>
        <h2>
          {t("A pause in the everyday.", "وقفة في زحام اليوم.")}
          <br />
          {t("A reason to", "سبب لكي")} <em>{t("come together.", "نلتقي.")}</em>
        </h2>
        <p>
          {t(
            "We believe the best moments don’t have to be grand. Sometimes, they’re a warm cup, a piece of chocolate, and a little time for yourself. That’s the feeling behind MADA.",
            "نؤمن بأن أجمل اللحظات لا تحتاج إلى الكثير. أحيانًا تكون فنجانًا دافئًا وقطعة شوكولاتة وقليلًا من الوقت لنفسك. هذا هو الشعور الذي يلهم مدى.",
          )}
        </p>
        <Link className="text-link" to="/about">
          {t("A little about us", "قليل من حكايتنا")}
          <ArrowUpRight size={18} />
        </Link>
        <Asterisk className="brand-flower" size={110} aria-hidden="true" />
      </section>
    </div>
  );
}
export function ShopPage({ chocolate = false }: { chocolate?: boolean }) {
  const reduced = useReducedMotion();
  const { t, lang } = useStore();
  const [params, setParams] = useSearchParams();
  const category = chocolate
    ? "chocolate"
    : ((categories.some((c) => c.id === params.get("category"))
        ? params.get("category") || "all"
        : "all") as Category);
  const query = params.get("q") || "";
  const sort = params.get("sort") || "featured";
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const filtered = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      `${p.name.en} ${p.name.ar} ${p.description[lang]}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "name")
    filtered.sort((a, b) => a.name[lang].localeCompare(b.name[lang]));
  return (
    <>
      <section
        className={"page-heading " + (chocolate ? "chocolate-heading" : "")}
      >
        <p className="eyebrow">
          {chocolate
            ? t(
                "A LITTLE LUXURY, A LOT OF LOVE",
                "قليل من الرفاهية وكثير من الحب",
              )
            : t("GOOD TASTE STARTS HERE", "المذاق الرائع يبدأ هنا")}
        </p>
        <h1>
          {chocolate
            ? t("The chocolate", "تشكيلة")
            : t("What’s your", "ما الذي")}{" "}
          <em>
            {chocolate
              ? t("collection.", "الشوكولاتة.")
              : t("little craving?", "تشتهيه؟")}
          </em>
        </h1>
        <p>
          {chocolate
            ? t(
                "Slow down. Give in. Savour every little moment.",
                "تمهّل. استمتع. تذوّق كل لحظة صغيرة.",
              )
            : t(
                "Coffee, chocolate, and everything that makes your day.",
                "قهوة وشوكولاتة وكل ما يجعل يومك أجمل.",
              )}
        </p>
        <Asterisk className="page-heading-star" size={150} aria-hidden="true" />
      </section>
      <section className="shop-section section-pad">
        <div className="shop-toolbar">
          <nav
            className="category-tabs"
            aria-label={t("Product categories", "فئات المنتجات")}
          >
            {(chocolate
              ? categories.filter((c) => c.id === "chocolate")
              : categories
            ).map((c) => (
              <button
                key={c.id}
                aria-pressed={category === c.id}
                className={category === c.id ? "active" : ""}
                onClick={() => update("category", c.id)}
              >
                {c.id === "all" ? t("Everything", "الكل") : c.name[lang]}
              </button>
            ))}
            {chocolate && (
              <Link to="/shop">
                {t("Explore full menu", "اكتشف القائمة كاملة")}
                <ArrowUpRight size={14} />
              </Link>
            )}
          </nav>
          <div className="shop-search-sort">
            <div className="search-field">
              <Search size={18} />
              <input
                aria-label={t("Search products", "ابحث عن المنتجات")}
                value={query}
                onChange={(e) => update("q", e.target.value)}
                placeholder={t("Find your favourite…", "ابحث عن مفضلك…")}
              />
              {query && (
                <button
                  className="icon-button"
                  aria-label={t("Clear search", "مسح البحث")}
                  onClick={() => update("q", "")}
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <label className="sort-control">
              <span>{t("Sort by", "ترتيب حسب")}</span>
              <select
                value={sort}
                onChange={(e) => update("sort", e.target.value)}
                aria-label={t("Sort products", "ترتيب المنتجات")}
              >
                <option value="featured">
                  {t("Our favourites", "مفضلاتنا")}
                </option>
                <option value="low">
                  {t("Price: low to high", "السعر: الأقل أولًا")}
                </option>
                <option value="high">
                  {t("Price: high to low", "السعر: الأعلى أولًا")}
                </option>
                <option value="name">{t("Name", "الاسم")}</option>
              </select>
            </label>
          </div>
        </div>
        <div className="result-count" aria-live="polite">
          {filtered.length}{" "}
          {t("little moments to choose from", "خيارات جميلة للاختيار")}
          <span>
            {t(
              "Illustrative menu · AED prices",
              "قائمة توضيحية · الأسعار بالدرهم",
            )}
          </span>
        </div>
        {filtered.length ? (
          <motion.div
            key={category + sort + query}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="product-grid shop-grid"
          >
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </motion.div>
        ) : (
          <div className="search-empty">
            <EmptyState kind="search" />
            <button className="text-link" onClick={() => setParams({})}>
              {t("Clear all filters", "مسح جميع الفلاتر")}
              <X size={14} />
            </button>
          </div>
        )}
        <RecentlyViewed />
      </section>
    </>
  );
}
export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const { recent, t } = useStore();
  const items = recent
    .filter((id) => id !== exclude)
    .map(findProduct)
    .filter((p) => !!p);
  return items.length ? (
    <section className="recent-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            {t("STILL ON YOUR MIND?", "ما زالت في بالك؟")}
          </p>
          <h2>
            {t("A second", "نظرة")} <em>{t("little look.", "ثانية.")}</em>
          </h2>
        </div>
      </div>
      <div className="product-grid">
        {items.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  ) : null;
}
export function ProductPage() {
  const { id } = useParams();
  const { view, t } = useStore();
  const product = findProduct(id || "");
  useEffect(() => {
    if (product) view(product.id);
  }, [product?.id]);
  if (!product) return <NotFound />;
  return (
    <div className="product-page section-pad">
      <BackLink />
      <div className="product-detail-layout">
        <div className="detail-photo">
          <ProductImage product={product} />
          <span className="photo-caption">
            {t(
              "A little visual inspiration · Illustrative photography",
              "إلهام بصري صغير · صورة توضيحية",
            )}
          </span>
        </div>
        <ProductConfiguration key={product.id} product={product} />
      </div>
      <RecentlyViewed exclude={product.id} />
    </div>
  );
}
export function FavoritesPage() {
  const { favorites, t } = useStore();
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">
          {t("SAVED WITH A LITTLE LOVE", "حُفظت بقليل من الحب")}
        </p>
        <h1>
          {t("Your kind of", "نكهات")} <em>{t("happiness.", "تحبها.")}</em>
        </h1>
        <p>
          {t(
            "All your favourites. In one lovely place.",
            "كل مفضلاتك في مكان جميل واحد.",
          )}
        </p>
      </section>
      <section className="section-pad favorites-section">
        {favorites.length ? (
          <div className="product-grid">
            {favorites.map((id) => (
              <ProductCard key={id} product={findProduct(id)!} />
            ))}
          </div>
        ) : (
          <EmptyState kind="favorites" />
        )}
      </section>
    </>
  );
}
export function OffersPage() {
  const { t, coupon, setCoupon, setToast } = useStore();
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">
          {t("BECAUSE YOU DESERVE A LITTLE EXTRA", "لأنك تستحق المزيد")}
        </p>
        <h1>
          {t("Little perks.", "عروض صغيرة.")}{" "}
          <em>{t("Big smiles.", "ابتسامات كبيرة.")}</em>
        </h1>
        <p>
          {t(
            "Something lovely to make your MADA moment even sweeter.",
            "شيء جميل يجعل لحظة مدى أحلى.",
          )}
        </p>
      </section>
      <section className="offers-section section-pad">
        <div className="offer-card">
          <div className="offer-art">
            <Gift size={50} strokeWidth={1} />
            <strong>
              10<em>%</em>
            </strong>
            <span>{t("A LITTLE TREAT", "هدية صغيرة")}</span>
          </div>
          <div className="offer-content">
            <p className="eyebrow">
              {t("YOUR EVERYDAY LITTLE PERK", "عرضك الجميل لكل يوم")}
            </p>
            <h2>
              {t("More joy.", "فرح أكثر.")}
              <br />
              <em>{t("Just because.", "لأنك تستحق.")}</em>
            </h2>
            <p>
              {t(
                "Enjoy 10% off your entire demo bag. A coffee for you, a chocolate for someone you love. Or both for you.",
                "استمتع بخصم ١٠٪ على حقيبتك التجريبية كاملة. قهوة لك وشوكولاتة لمن تحب. أو الاثنتان لك.",
              )}
            </p>
            <div className="offer-code">
              MOMENTS10 <span>{t("10% OFF", "خصم ١٠٪")}</span>
            </div>
            <Magnetic
              onClick={() => {
                setCoupon("MOMENTS10");
                setToast(
                  t(
                    "Your 10% treat is ready in the bag.",
                    "خصمك ١٠٪ جاهز في الحقيبة.",
                  ),
                );
              }}
            >
              {coupon
                ? t("Perk applied", "تم تطبيق العرض")
                : t("Make it mine", "تفعيل العرض")}
              {coupon ? <Check size={18} /> : <Plus size={18} />}
            </Magnetic>
            <Link className="text-link" to="/shop">
              {t("Find something lovely", "اكتشف شيئًا جميلًا")}
              <ArrowUpRight size={16} />
            </Link>
            <small>
              {t(
                "Demo offer. Applies to all illustrative products. No minimum. Cannot be exchanged for cash.",
                "عرض توضيحي لجميع المنتجات التجريبية دون حد أدنى. لا يُستبدل بمبلغ نقدي.",
              )}
            </small>
          </div>
        </div>
      </section>
    </>
  );
}
export function CartPage() {
  const { cart, t } = useStore();
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">
          {t("A BAG FULL OF LITTLE MOMENTS", "حقيبة مليئة باللحظات الجميلة")}
        </p>
        <h1>
          {t("Good things", "أشياء جميلة")}{" "}
          <em>{t("are waiting.", "تنتظرك.")}</em>
        </h1>
      </section>
      <section className="cart-page section-pad">
        {cart.length ? (
          <div className="cart-page-grid">
            <div>
              <CartLines />
              <BackLink />
            </div>
            <aside>
              <h2>{t("The little details", "التفاصيل الصغيرة")}</h2>
              <Summary />
            </aside>
          </div>
        ) : (
          <EmptyState />
        )}
      </section>
    </>
  );
}
export function CheckoutPage() {
  const { cart, t, total, setCart, setCoupon } = useStore();
  const [complete, setComplete] = useState(false);
  const [totalPaid, setTotalPaid] = useState(0);
  const [name, setName] = useState("");
  const [time, setTime] = useState("30");
  if (complete)
    return (
      <section className="checkout-success section-pad">
        <span className="success-icon">
          <CheckCircle2 size={58} strokeWidth={1} />
        </span>
        <p className="eyebrow">
          {t("A LOVELY LITTLE PRACTICE RUN", "تجربة صغيرة جميلة")}
        </p>
        <h1>
          {t("Good taste,", "مذاق رائع،")}
          <br />
          <em>{t("great choice.", "واختيار أجمل.")}</em>
        </h1>
        <p>
          {t(
            `Thank you, ${name}. Your demo checkout is complete.`,
            `شكرًا ${name}. اكتملت تجربة إتمام الطلب.`,
          )}
        </p>
        <div className="demo-receipt">
          <span>{t("Demo total", "الإجمالي التجريبي")}</span>
          <Price value={totalPaid} />
          <p>
            {t(
              "No order was sent. No payment was taken.",
              "لم يُرسل أي طلب ولم يُحصّل أي مبلغ.",
            )}
          </p>
        </div>
        <Link className="button" to="/shop">
          {t("Back for another little look", "العودة للقائمة")}
          <ArrowUpRight size={18} />
        </Link>
      </section>
    );
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">
          {t("ONE LAST LITTLE STEP", "خطوة صغيرة أخيرة")}
        </p>
        <h1>
          {t("Make the moment", "اجعل اللحظة")} <em>{t("yours.", "لك.")}</em>
        </h1>
        <p>
          {t(
            "Demo checkout only. Nothing is sent, charged or reserved.",
            "إتمام طلب تجريبي فقط. لا إرسال أو دفع أو حجز.",
          )}
        </p>
      </section>
      <section className="section-pad checkout-page">
        {cart.length ? (
          <div className="checkout-grid">
            <form
              className="checkout-form"
              onSubmit={(e) => {
                e.preventDefault();
                setTotalPaid(total);
                setComplete(true);
                setCart([]);
                setCoupon("");
                window.scrollTo({ top: 0 });
              }}
            >
              <div className="checkout-step">
                <span>01</span>
                <h2>{t("A name for your cup", "اسم لفنجانك")}</h2>
              </div>
              <label htmlFor="checkout-name">
                {t(
                  "First name (a nickname is fine)",
                  "الاسم الأول (يمكن استخدام لقب)",
                )}
              </label>
              <input
                id="checkout-name"
                required
                minLength={2}
                maxLength={60}
                autoComplete="given-name"
                placeholder={t("What should we call you?", "بماذا نناديك؟")}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className="checkout-step">
                <span>02</span>
                <h2>{t("Your moment, your time", "لحظتك، في وقتك")}</h2>
              </div>
              <fieldset className="collection-field">
                <legend>
                  {t("Simulated collection time", "وقت استلام تجريبي")}
                </legend>
                <div className="collection-option">
                  <Coffee size={22} />
                  <div>
                    <strong>
                      {t("Café collection", "الاستلام من المقهى")}
                    </strong>
                    <p>
                      {t(
                        "A demo experience — no visit is booked.",
                        "تجربة توضيحية — لن تُحجز أي زيارة.",
                      )}
                    </p>
                  </div>
                  <Check size={18} />
                </div>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  aria-label={t("Collection time", "وقت الاستلام")}
                >
                  <option value="30">
                    {t("In about 30 minutes", "خلال ٣٠ دقيقة تقريبًا")}
                  </option>
                  <option value="60">
                    {t("In about 1 hour", "خلال ساعة تقريبًا")}
                  </option>
                  <option value="120">
                    {t("In about 2 hours", "خلال ساعتين تقريبًا")}
                  </option>
                </select>
              </fieldset>
              <label htmlFor="order-note">
                {t("A little note (optional)", "ملاحظة صغيرة (اختياري)")}
              </label>
              <textarea
                id="order-note"
                rows={3}
                maxLength={250}
                placeholder={t(
                  "Any preferences for this demo?",
                  "أي تفضيلات لهذه التجربة؟",
                )}
              />
              <div className="checkout-step">
                <span>03</span>
                <h2>{t("Enjoy the experience", "استمتع بالتجربة")}</h2>
              </div>
              <div className="demo-payment">
                <Sparkles size={21} />
                <p>
                  {t(
                    "This is a frontend demonstration. No card details, payment, real order, or personal contact information required.",
                    "هذا عرض توضيحي للواجهة. لا حاجة لبيانات بطاقة أو دفع أو طلب حقيقي أو بيانات اتصال شخصية.",
                  )}
                </p>
              </div>
              <Magnetic type="submit">
                {t("Complete demo checkout", "إكمال الطلب التجريبي")}
                <ArrowRight size={18} />
              </Magnetic>
            </form>
            <aside className="checkout-summary">
              <h2>{t("Your little bag", "حقيبتك الصغيرة")}</h2>
              <CartLines />
              <Summary checkoutLink={false} />
            </aside>
          </div>
        ) : (
          <EmptyState />
        )}
      </section>
    </>
  );
}
export function AboutPage() {
  const { t } = useStore();
  return (
    <>
      <section className="about-hero">
        <div>
          <p className="eyebrow">
            {t("THE FEELING BEHIND MADA", "الشعور الذي يلهم مدى")}
          </p>
          <h1>
            {t("A little more", "مساحة أكبر")}
            <br />
            <em>{t("meaningful.", "للمعنى.")}</em>
          </h1>
          <p>
            {t(
              "Some days call for a perfect coffee. Others, a little chocolate. Every day calls for a moment that’s just yours.",
              "بعض الأيام تحتاج قهوة مثالية. وأخرى تحتاج قليلًا من الشوكولاتة. وكل يوم يستحق لحظة لك وحدك.",
            )}
          </p>
          <a
            href="#our-philosophy"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("our-philosophy")
                ?.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "instant"
                    : "smooth",
                });
            }}
            className="text-link"
          >
            {t("Discover our philosophy", "اكتشف فلسفتنا")}
            <ArrowDown size={16} />
          </a>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}images/hero.webp`}
          alt={t(
            "Coffee and chocolate shared on an ivory table",
            "قهوة وشوكولاتة على طاولة عاجية",
          )}
        />
      </section>
      <section className="about-philosophy section-pad" id="our-philosophy">
        <p className="eyebrow">
          {t("LITTLE THINGS. LASTING FEELINGS.", "تفاصيل صغيرة. ومشاعر تدوم.")}
        </p>
        <h2>
          {t("The everyday deserves", "كل يوم يستحق")}
          <br />
          <em>{t("a little extraordinary.", "شيئًا استثنائيًا.")}</em>
        </h2>
        <p>
          {t(
            "This MADA concept celebrates a simple idea: good taste brings people together. A considered menu, thoughtful details, and room to slow down. A digital café experience that feels as warm as the cup in your hands.",
            "يحتفي هذا التصوّر لمدى بفكرة بسيطة: المذاق الجميل يجمع الناس. قائمة مدروسة وتفاصيل بعناية ومساحة للتمهّل. تجربة مقهى رقمية بدفء الفنجان بين يديك.",
          )}
        </p>
        <div className="philosophy-grid">
          {[
            {
              Icon: Coffee,
              title: t("Craft in every cup", "عناية في كل فنجان"),
              text: t(
                "From the first sip to the last quiet moment. Coffee that becomes a ritual.",
                "من الرشفة الأولى حتى آخر لحظة هدوء. قهوة تصبح طقسًا.",
              ),
            },
            {
              Icon: Leaf,
              title: t("Beauty in simplicity", "الجمال في البساطة"),
              text: t(
                "Thoughtful flavours and little details. The things that matter, done beautifully.",
                "نكهات مدروسة وتفاصيل صغيرة. ما يهمنا، نقدمه بجمال.",
              ),
            },
            {
              Icon: Heart,
              title: t("Joy in connection", "الفرح في اللقاء"),
              text: t(
                "For catch-ups, celebrations, and the lovely ordinary moments in between.",
                "للقاءات والاحتفالات وللحظات اليومية الجميلة بينها.",
              ),
            },
          ].map(({ Icon, title, text }) => (
            <div key={title}>
              <Icon size={28} strokeWidth={1} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <Link className="button" to="/shop">
          {t("Find your MADA moment", "اكتشف لحظتك مع مدى")}
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </>
  );
}
export function ContactPage() {
  const { t } = useStore();
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">
          {t("GOOD CONVERSATIONS START HERE", "الحوارات الجميلة تبدأ هنا")}
        </p>
        <h1>
          {t("A little", "لنقل")} <em>{t("hello.", "مرحبًا.")}</em>
        </h1>
        <p>
          {t(
            "Questions, thoughts, or just a little love. We’re all ears.",
            "أسئلة أو أفكار أو قليل من الحب. نحن نسمعك.",
          )}
        </p>
      </section>
      <section className="contact-layout section-pad">
        <div className="contact-copy">
          <Coffee size={36} strokeWidth={1} />
          <h2>
            {t("Let’s make", "لنجعل")}
            <br />
            <em>{t("a connection.", "التواصل أجمل.")}</em>
          </h2>
          <p>
            {t(
              "Try the contact experience using a nickname and a sample message. This demo never sends your information.",
              "جرّب نموذج التواصل باستخدام لقب ورسالة تجريبية. لا يُرسل هذا العرض أي معلومات.",
            )}
          </p>
          <div className="contact-note">
            <MapPin size={20} />
            <span>
              {t(
                "Inspired by the MADA café experience in the UAE.",
                "مستوحى من تجربة مقهى مدى في الإمارات.",
              )}
            </span>
          </div>
          <div className="contact-note">
            <Clock3 size={20} />
            <span>
              {t(
                "For verified locations, hours and contact details, visit the original store.",
                "للمواقع وساعات العمل وبيانات التواصل الموثّقة، يُرجى زيارة المتجر الأصلي.",
              )}
            </span>
          </div>
          <a
            className="text-link"
            href="https://store.madacafe.ae/"
            target="_blank"
            rel="noreferrer"
          >
            {t("Visit the original MADA store", "زيارة متجر مدى الأصلي")}
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="contact-form-wrap">
          {sent ? (
            <div className="contact-success" role="status">
              <CheckCircle2 size={45} strokeWidth={1} />
              <h2>{t("A lovely little hello.", "مرحبًا بكل حب.")}</h2>
              <p>
                {t(
                  "Your demo message is complete. Nothing was sent or stored.",
                  "اكتملت رسالتك التجريبية. لم يتم إرسال أو تخزين أي شيء.",
                )}
              </p>
              <button
                className="button outline-button"
                onClick={() => setSent(false)}
              >
                {t("Try another message", "جرّب رسالة أخرى")}
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <h2>{t("Leave a little note", "اترك رسالة صغيرة")}</h2>
              <label htmlFor="contact-name">
                {t("Your name or nickname", "اسمك أو لقبك")}
              </label>
              <input id="contact-name" required minLength={2} maxLength={60} />
              <label htmlFor="contact-topic">
                {t("What’s on your mind?", "ما الذي يشغلك؟")}
              </label>
              <select id="contact-topic">
                <option>{t("Just saying hello", "أقول مرحبًا")}</option>
                <option>{t("The menu", "القائمة")}</option>
                <option>
                  {t("Gifts & celebrations", "الهدايا والاحتفالات")}
                </option>
                <option>{t("Something else", "شيء آخر")}</option>
              </select>
              <label htmlFor="contact-message">
                {t("Your sample message", "رسالتك التجريبية")}
              </label>
              <textarea
                id="contact-message"
                required
                minLength={5}
                maxLength={1000}
                rows={5}
              />
              <Magnetic type="submit">
                {t("Preview message confirmation", "معاينة تأكيد الرسالة")}
                <ArrowUpRight size={18} />
              </Magnetic>
              <p className="demo-note">
                {t(
                  "Demo form. Messages are not sent or saved.",
                  "نموذج تجريبي. لا يتم إرسال أو حفظ الرسائل.",
                )}
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
export function NotFound() {
  const { t } = useStore();
  return (
    <section className="not-found section-pad">
      <span className="error-number">
        4<Coffee size={95} strokeWidth={1} />4
      </span>
      <p className="eyebrow">{t("A LITTLE DETOUR", "انعطافة صغيرة")}</p>
      <h1>
        {t("This cup", "هذا الفنجان")} <em>{t("is empty.", "فارغ.")}</em>
      </h1>
      <p>
        {t(
          "The page you’re looking for has wandered off. Something lovely is still waiting on the menu.",
          "الصفحة التي تبحث عنها غير موجودة. ما زال شيء جميل ينتظرك في القائمة.",
        )}
      </p>
      <Link className="button" to="/shop">
        {t("Back to the good things", "العودة للأشياء الجميلة")}
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}
