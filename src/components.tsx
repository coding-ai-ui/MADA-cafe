import { useEffect, useRef, useState } from "react";
import type { ReactNode, CSSProperties, MouseEvent } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Heart,
  Search,
  ShoppingBag,
  Menu,
  X,
  Plus,
  Minus,
  Coffee,
  Home,
  Check,
  Trash2,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import type { Product } from "./data";
import {
  findProduct,
  isDrink,
  milkOptions,
  sizeOptions,
  sweetnessOptions,
} from "./data";
import { useStore, defaultSelection, itemPrice } from "./store";
import type { Selection } from "./store";
export function Price({ value }: { value: number }) {
  const { lang } = useStore();
  return (
    <span className="price">
      <span>{lang === "ar" ? "د.إ" : "AED"}</span>{" "}
      {new Intl.NumberFormat(lang === "ar" ? "ar-AE" : "en-AE", {
        maximumFractionDigits: 2,
      }).format(value)}
    </span>
  );
}
export function Wordmark() {
  return (
    <span className="wordmark">
      <span>
        MADA<span className="logo-dot">.</span>
      </span>
      <small>CAFÉ & CHOCOLATE</small>
    </span>
  );
}
export function ProductImage({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const { lang } = useStore();
  return (
    <div
      role="img"
      aria-label={product.name[lang]}
      className={"product-image " + className}
      style={
        {
          "--image-x": `${(product.image % 3) * 50}%`,
          "--image-y": `${Math.floor(product.image / 3) * 100}%`,
        } as CSSProperties
      }
    />
  );
}
export function Magnetic({
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={"button magnetic " + className}
      onClick={onClick}
      onPointerMove={(e) => {
        if (
          e.pointerType === "mouse" &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.08}px, ${(e.clientY - r.top - r.height / 2) * 0.12}px)`;
        }
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </button>
  );
}
export function Header() {
  const { t, lang, setLang, count, setCartOpen, favorites } = useStore();
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const links = [
    ["/shop", t("The Menu", "القائمة")],
    ["/chocolate", t("Chocolate", "الشوكولاتة")],
    ["/about", t("Our Story", "حكايتنا")],
    ["/offers", t("Little Perks", "عروضنا")],
  ];
  return (
    <>
      <div className="announcement">
        {t(
          "Life tastes better with a little MADA.",
          "للحياة مذاق أجمل مع مدى.",
        )}{" "}
        <span>✦</span>{" "}
        {t("Take a moment. Make it yours.", "خذ لحظة. واجعلها لك.")}
      </div>
      <header className="header">
        <Link to="/" aria-label={t("MADA home", "الرئيسية")}>
          <Wordmark />
        </Link>
        <nav
          className="desktop-nav"
          aria-label={t("Main navigation", "التنقل الرئيسي")}
        >
          {links.map(([url, label]) => (
            <NavLink key={url} to={url}>
              {label}
              {url === "/offers" && <span className="nav-dot" />}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="language-button"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            aria-label={t("Switch to Arabic", "Switch to English")}
          >
            {lang === "en" ? "العربية" : "English"}
          </button>
          <span className="nav-divider" />
          <button
            className="icon-button"
            onClick={() => setSearch(true)}
            aria-label={t("Search the menu", "ابحث في القائمة")}
          >
            <Search size={20} />
          </button>
          <Link
            className="icon-button desktop-favorite"
            to="/favorites"
            aria-label={t("Favorites", "المفضلة")}
          >
            <Heart size={20} />
            {favorites.length > 0 && <i className="tiny-dot" />}
          </Link>
          <button
            className="icon-button bag-button"
            data-cart-target
            onClick={() => setCartOpen(true)}
            aria-label={t(
              `Shopping bag, ${count} items`,
              `حقيبة التسوق، ${count} عناصر`,
            )}
          >
            <ShoppingBag size={20} />
            <motion.span
              key={count}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              className="cart-count"
            >
              {count}
            </motion.span>
          </button>
          <button
            className="icon-button mobile-menu-button"
            aria-label={t("Open navigation", "افتح القائمة")}
            onClick={() => setMobile(true)}
          >
            <Menu />
          </button>
        </div>
      </header>
      {mobile && (
        <Overlay
          label={t("Navigation", "التنقل")}
          onClose={() => setMobile(false)}
          className="mobile-menu"
        >
          <Wordmark />
          <nav>
            {links.map(([url, label], i) => (
              <Link key={url} to={url} onClick={() => setMobile(false)}>
                <small>0{i + 1}</small>
                {label}
                <ArrowUpRight />
              </Link>
            ))}
            <Link to="/contact" onClick={() => setMobile(false)}>
              <small>05</small>
              {t("Say hello", "تواصل معنا")}
              <ArrowUpRight />
            </Link>
          </nav>
          <p>{t("Coffee. Chocolate. Connection.", "قهوة. شوكولاتة. ولقاء.")}</p>
        </Overlay>
      )}
      {search && (
        <Overlay
          label={t("Find your next favourite", "اكتشف مفضلك القادم")}
          onClose={() => setSearch(false)}
          className="search-dialog"
        >
          <p className="eyebrow">
            {t("A little something for you", "شيء صغير من أجلك")}
          </p>
          <h2>{t("What are you craving?", "ماذا تشتهي؟")}</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/shop?q=" + encodeURIComponent(query));
              setSearch(false);
            }}
          >
            <label htmlFor="global-search">
              {t(
                "Search coffee, chocolate and more",
                "ابحث عن القهوة والشوكولاتة والمزيد",
              )}
            </label>
            <div className="search-field">
              <Search />
              <input
                id="global-search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  "Try “latte” or “chocolate”",
                  "جرّب «لاتيه» أو «شوكولاتة»",
                )}
              />
              <button className="icon-button" aria-label={t("Search", "بحث")}>
                <ArrowRight />
              </button>
            </div>
          </form>
          <div className="search-suggestions">
            {["coffee", "chocolate", "bakery", "matcha"].map((c, i) => (
              <Link
                key={c}
                to={"/shop?category=" + c}
                onClick={() => setSearch(false)}
              >
                {
                  [
                    t("Coffee", "قهوة"),
                    t("Chocolate", "شوكولاتة"),
                    t("Bakery", "مخبوزات"),
                    t("Matcha", "ماتشا"),
                  ][i]
                }
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </Overlay>
      )}
      <nav
        className="bottom-nav"
        aria-label={t("Mobile navigation", "التنقل للهاتف")}
      >
        <NavLink to="/" end>
          <Home size={20} />
          <span>{t("Home", "الرئيسية")}</span>
        </NavLink>
        <NavLink to="/shop">
          <Coffee size={20} />
          <span>{t("Menu", "القائمة")}</span>
        </NavLink>
        <NavLink to="/favorites">
          <Heart size={20} />
          <span>{t("Saved", "المفضلة")}</span>
        </NavLink>
        <button onClick={() => setCartOpen(true)}>
          <ShoppingBag size={20} />
          <span>
            {t("Bag", "الحقيبة")} ({count})
          </span>
        </button>
      </nav>
    </>
  );
}
export function Footer() {
  const { t } = useStore();
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" aria-label={t("MADA home", "الرئيسية")}>
            <Wordmark />
          </Link>
          <p>
            {t("Good taste. Great moments.", "مذاق رائع. لحظات أجمل.")}
            <br />
            {t("A little happiness in the everyday.", "سعادة صغيرة في كل يوم.")}
          </p>
        </div>
        <div className="footer-links">
          <div>
            <h3>{t("Find your favourite", "اكتشف مفضلك")}</h3>
            <Link to="/shop">{t("Explore the menu", "اكتشف القائمة")}</Link>
            <Link to="/chocolate">
              {t("The chocolate collection", "تشكيلة الشوكولاتة")}
            </Link>
            <Link to="/offers">{t("Little perks", "عروضنا")}</Link>
          </div>
          <div>
            <h3>{t("A little more MADA", "المزيد عن مدى")}</h3>
            <Link to="/about">{t("Our story", "حكايتنا")}</Link>
            <Link to="/contact">{t("Get in touch", "تواصل معنا")}</Link>
            <Link to="/favorites">{t("Your favourites", "مفضلتك")}</Link>
          </div>
        </div>
        <div className="footer-signoff">
          <span>{t("Made for", "صُنعت")}</span>
          <em>{t("your moments.", "للحظاتك.")}</em>
          <Sparkles size={24} />
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} MADA ·{" "}
          {t("Frontend concept", "تصور واجهة أمامية")}
        </span>
        <span>
          {t("Coffee. Chocolate. Connection.", "قهوة. شوكولاتة. ولقاء.")}
        </span>
      </div>
      <p className="disclosure">
        {t(
          "Independent demo. Products, AED prices, imagery and wordmark are illustrative, not verified MADA assets. No orders or payments are processed.",
          "عرض توضيحي مستقل. المنتجات والأسعار بالدرهم والصور والشعار النصي توضيحية وليست أصولًا موثّقة لمدى. لا تتم معالجة أي طلبات أو مدفوعات.",
        )}
      </p>
    </footer>
  );
}
export function Overlay({
  children,
  label,
  onClose,
  className = "",
}: {
  children: ReactNode;
  label: string;
  onClose: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = old;
      previous?.focus();
    };
  }, []);
  return createPortal(
    <dialog
      ref={ref}
      className={"overlay " + className}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const items = Array.from(
          e.currentTarget.querySelectorAll<HTMLElement>(
            'a[href]:not([tabindex="-1"]),button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]',
          ),
        ).filter((el) => el.getClientRects().length > 0);
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className="dialog-content"
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.3 }}
      >
        <button
          className="icon-button dialog-close"
          aria-label={useStore().t("Close", "إغلاق")}
          onClick={onClose}
        >
          <X size={22} />
        </button>
        {children}
      </motion.div>
    </dialog>,
    document.body,
  );
}
export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { lang, t, favorites, toggleFavorite, setQuickId, view, add } =
    useStore();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const saved = favorites.includes(product.id);
  return (
    <motion.article
      ref={ref}
      className="product-card"
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "30px" }}
      transition={{
        duration: reduced ? 0 : 0.45,
        delay: reduced ? 0 : Math.min(index, 3) * 0.06,
      }}
      onPointerMove={(e) => {
        if (
          e.pointerType === "mouse" &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--tilt",
            `${((e.clientX - r.left - r.width / 2) / r.width) * 3}deg`,
          );
        }
      }}
      onPointerLeave={() => ref.current?.style.setProperty("--tilt", "0deg")}
    >
      <div className="product-visual">
        <Link to={"/product/" + product.id} tabIndex={-1} aria-hidden="true">
          <ProductImage product={product} />
        </Link>
        {product.tag && (
          <span className="product-tag">
            {product.id === "iced-spanish-latte"
              ? t("BESTSELLER", "الأكثر طلبًا")
              : product.category === "chocolate"
                ? t("SIGNATURE", "مميز")
                : t("A LITTLE FAVOURITE", "من المفضلات")}
          </span>
        )}
        <motion.button
          whileTap={{ scale: 0.8 }}
          className={"favorite-button icon-button " + (saved ? "saved" : "")}
          aria-label={
            saved
              ? t("Remove from favorites", "إزالة من المفضلة")
              : t("Save to favorites", "أضف إلى المفضلة")
          }
          aria-pressed={saved}
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </motion.button>
        <button
          className="quick-view"
          onClick={() => {
            view(product.id);
            setQuickId(product.id);
          }}
        >
          {t("A closer look", "نظرة أقرب")}
          <ArrowUpRight size={15} />
        </button>
      </div>
      <div className="product-meta">
        <div>
          <Link to={"/product/" + product.id}>
            <h3>{product.name[lang]}</h3>
          </Link>
          <Price value={product.price} />
        </div>
        <button
          className="add-button"
          aria-label={t(
            `Add ${product.name.en} to bag`,
            `أضف ${product.name.ar} إلى الحقيبة`,
          )}
          onClick={(e) =>
            add(
              product.id,
              1,
              defaultSelection,
              e.currentTarget.getBoundingClientRect(),
            )
          }
        >
          <Plus size={20} />
        </button>
      </div>
    </motion.article>
  );
}
export function Quantity({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  const { t } = useStore();
  return (
    <div className="quantity">
      <button
        type="button"
        className="icon-button"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        aria-label={t("Decrease quantity", "تقليل الكمية")}
      >
        <Minus size={15} />
      </button>
      <output aria-live="polite">{value}</output>
      <button
        type="button"
        className="icon-button"
        disabled={value >= 99}
        onClick={() => onChange(value + 1)}
        aria-label={t("Increase quantity", "زيادة الكمية")}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
export function ProductConfiguration({
  product,
  modal = false,
}: {
  product: Product;
  modal?: boolean;
}) {
  const { lang, t, add, favorites, toggleFavorite, setQuickId } = useStore();
  const [selection, setSelection] = useState<Selection>(defaultSelection);
  const [quantity, setQuantity] = useState(1);
  const [info, setInfo] = useState("ingredients");
  const [justAdded, setJustAdded] = useState(false);
  useEffect(() => {
    if (justAdded) {
      const timer = setTimeout(() => setJustAdded(false), 2200);
      return () => clearTimeout(timer);
    }
  }, [justAdded]);
  const cost =
    product.price +
    (isDrink(product) ? selection.size * 5 + (selection.milk ? 3 : 0) : 0);
  return (
    <div className="product-configuration">
      <p className="eyebrow">
        {t("A MADA moment", "لحظة مدى")} <span> / </span>{" "}
        {t("Illustrative menu", "قائمة توضيحية")}
      </p>
      <h1>{product.name[lang]}</h1>
      <div className="detail-price">
        <Price value={cost} />
        <span>{t("Made to be savoured", "للاستمتاع بكل لحظة")}</span>
      </div>
      <p className="product-description">{product.description[lang]}</p>
      {isDrink(product) && (
        <div className="customization">
          {(
            [
              {
                key: "size",
                label: t("Your size", "الحجم"),
                options: sizeOptions,
              },
              {
                key: "milk",
                label: t("Your milk", "الحليب"),
                options: milkOptions,
              },
              {
                key: "sweetness",
                label: t("Your sweetness", "الحلاوة"),
                options: sweetnessOptions,
              },
            ] as const
          ).map((group) => (
            <fieldset key={group.key}>
              <legend>{group.label}</legend>
              <div className="option-group">
                {group.options.map((opt, i) => (
                  <label
                    key={opt.en}
                    className={selection[group.key] === i ? "selected" : ""}
                  >
                    <input
                      type="radio"
                      name={group.key}
                      checked={selection[group.key] === i}
                      onChange={() =>
                        setSelection({ ...selection, [group.key]: i })
                      }
                    />
                    {opt[lang]}
                    {group.key === "size" && i === 1 ? (
                      <small> +5</small>
                    ) : group.key === "milk" && i > 0 ? (
                      <small> +3</small>
                    ) : null}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      )}
      <div className="detail-buy">
        <Quantity value={quantity} onChange={setQuantity} />
        <Magnetic
          onClick={(e) => {
            add(
              product.id,
              quantity,
              selection,
              e.currentTarget.getBoundingClientRect(),
            );
            setJustAdded(true);
          }}
        >
          <span aria-live="polite">
            {justAdded
              ? t("Added to bag", "أُضيف إلى الحقيبة")
              : t("Add to bag", "أضف إلى الحقيبة")}
          </span>{" "}
          <span>·</span> <Price value={cost * quantity} />
          <ShoppingBag size={18} />
        </Magnetic>
        <button
          className={
            "icon-button detail-heart " +
            (favorites.includes(product.id) ? "saved" : "")
          }
          onClick={() => toggleFavorite(product.id)}
          aria-label={t("Toggle favorite", "تبديل المفضلة")}
          aria-pressed={favorites.includes(product.id)}
        >
          <Heart
            fill={favorites.includes(product.id) ? "currentColor" : "none"}
          />
        </button>
      </div>
      <div className="detail-info">
        {["ingredients", "allergens"].map((key) => (
          <div key={key}>
            <button
              aria-expanded={info === key}
              onClick={() => setInfo(info === key ? "" : key)}
            >
              {key === "ingredients"
                ? t("The good things inside", "المكونات")
                : t("Allergen information", "معلومات الحساسية")}
              {info === key ? <Minus size={16} /> : <Plus size={16} />}
            </button>
            {info === key && (
              <p>
                {product[key as "ingredients" | "allergens"][lang]}{" "}
                {key === "allergens" &&
                  t(
                    "Illustrative recipe. Please verify with the café before consuming.",
                    "وصفة توضيحية. يُرجى التأكد من المقهى قبل الاستهلاك.",
                  )}
              </p>
            )}
          </div>
        ))}
      </div>
      {modal && (
        <Link
          className="text-link"
          to={"/product/" + product.id}
          onClick={() => setQuickId(null)}
        >
          {t("View all the details", "عرض جميع التفاصيل")}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}
export function QuickView() {
  const { quickId, setQuickId, t } = useStore();
  const product = quickId ? findProduct(quickId) : undefined;
  return product ? (
    <Overlay
      label={t("Product quick view", "عرض سريع للمنتج")}
      onClose={() => setQuickId(null)}
      className="quick-dialog"
    >
      <div className="quick-layout">
        <ProductImage product={product} />
        <ProductConfiguration key={product.id} product={product} modal />
      </div>
    </Overlay>
  ) : null;
}
export function EmptyState({
  kind = "bag",
}: {
  kind?: "bag" | "favorites" | "search";
}) {
  const { t } = useStore();
  const Icon =
    kind === "favorites" ? Heart : kind === "search" ? Search : ShoppingBag;
  return (
    <div className="empty-state">
      <span className="empty-orbit">
        <Icon size={46} strokeWidth={1} />
        <Sparkles className="empty-sparkle" size={22} />
      </span>
      <h2>
        {kind === "bag"
          ? t("Room for something lovely.", "هناك مكان لشيء جميل.")
          : kind === "favorites"
            ? t("Keep a little love here.", "احتفظ بما تحب هنا.")
            : t("Not on the menu. Yet.", "لم نجد ما تبحث عنه.")}
      </h2>
      <p>
        {kind === "bag"
          ? t(
              "Your bag is waiting for its first little moment of happiness.",
              "حقيبتك تنتظر أول لحظة سعادة.",
            )
          : kind === "favorites"
            ? t(
                "Tap a heart to save the things you love. They’ll be right here.",
                "اضغط على القلب لحفظ ما تحب. ستجده هنا دائمًا.",
              )
            : t(
                "Try a different search or explore all the good things.",
                "جرّب بحثًا آخر أو اكتشف جميع الخيارات.",
              )}
      </p>
      <Link className="button" to="/shop" onClick={() => {}}>
        {t("Explore the menu", "اكتشف القائمة")}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
export function CartLines() {
  const { cart, lang, t, updateQuantity } = useStore();
  return (
    <div className="cart-lines">
      {cart.map((item) => {
        const p = findProduct(item.id)!;
        return (
          <div className="cart-line" key={item.key}>
            <Link to={"/product/" + p.id}>
              <ProductImage product={p} />
            </Link>
            <div className="cart-line-info">
              <Link to={"/product/" + p.id}>
                <h3>{p.name[lang]}</h3>
              </Link>
              {isDrink(p) && (
                <p>
                  {sizeOptions[item.size][lang]} ·{" "}
                  {milkOptions[item.milk][lang]} ·{" "}
                  {sweetnessOptions[item.sweetness][lang]}
                </p>
              )}
              <div className="cart-line-controls">
                <Quantity
                  value={item.quantity}
                  onChange={(q) => updateQuantity(item.key, q)}
                />
                <Price value={itemPrice(item) * item.quantity} />
              </div>
            </div>
            <button
              className="icon-button remove-item"
              aria-label={t(`Remove ${p.name.en}`, `إزالة ${p.name.ar}`)}
              onClick={() => updateQuantity(item.key, 0)}
            >
              <Trash2 size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
export function Summary({ checkoutLink = true }: { checkoutLink?: boolean }) {
  const { t, subtotal, discount, total, coupon, setCoupon, setCartOpen } =
    useStore();
  const [code, setCode] = useState(coupon);
  const [error, setError] = useState(false);
  return (
    <div className="summary">
      <form
        className="coupon-form"
        onSubmit={(e) => {
          e.preventDefault();
          const valid = code.trim().toUpperCase() === "MOMENTS10";
          setError(!valid);
          if (valid) setCoupon("MOMENTS10");
        }}
      >
        <label htmlFor="perk-code">
          {t("A little perk?", "لديك رمز عرض؟")}
        </label>
        <div>
          <input
            id="perk-code"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            placeholder={t("Your offer code", "رمز العرض")}
            aria-invalid={error}
          />
          <button type="submit">{t("Apply", "تطبيق")}</button>
        </div>
        {error && (
          <p role="alert" className="error-text">
            {t(
              "That code isn’t available. Try MOMENTS10.",
              "هذا الرمز غير متاح. جرّب MOMENTS10.",
            )}
          </p>
        )}
        {coupon && (
          <p className="coupon-success">
            <Check size={14} />
            {t("MOMENTS10 · 10% off applied", "MOMENTS10 · تم تطبيق خصم ١٠٪")}
            <button
              type="button"
              onClick={() => {
                setCoupon("");
                setCode("");
              }}
              aria-label={t("Remove offer code", "إزالة رمز العرض")}
            >
              <X size={14} />
            </button>
          </p>
        )}
      </form>
      <div className="summary-row">
        <span>{t("Subtotal", "المجموع الفرعي")}</span>
        <Price value={subtotal} />
      </div>
      {discount > 0 && (
        <div className="summary-row discount">
          <span>{t("A little treat (10%)", "هدية صغيرة (١٠٪)")}</span>
          <span>
            − <Price value={discount} />
          </span>
        </div>
      )}
      <div className="summary-row">
        <span>{t("Collection", "الاستلام")}</span>
        <span>{t("Complimentary", "مجانًا")}</span>
      </div>
      <div className="summary-row total">
        <span>{t("Total", "الإجمالي")}</span>
        <Price value={total} />
      </div>
      {checkoutLink && (
        <Link
          className="button"
          to="/checkout"
          onClick={() => setCartOpen(false)}
        >
          {t("Continue to demo checkout", "متابعة إتمام الطلب التجريبي")}
          <ArrowRight size={18} />
        </Link>
      )}
      <p className="demo-note">
        {t(
          "Just a little demo. No real orders or payments.",
          "عرض تجريبي فقط. لا طلبات أو مدفوعات حقيقية.",
        )}
      </p>
    </div>
  );
}
export function CartDrawer() {
  const { cartOpen, setCartOpen, t, count, cart } = useStore();
  return cartOpen ? (
    <Overlay
      className="cart-drawer"
      label={t("Your shopping bag", "حقيبة التسوق")}
      onClose={() => setCartOpen(false)}
    >
      <p className="eyebrow">
        {t("Good things inside", "أشياء جميلة بالداخل")}
      </p>
      <h2>
        {t("Your little bag", "حقيبتك الصغيرة")} <sup>({count})</sup>
      </h2>
      {cart.length ? (
        <>
          <div
            className="drawer-lines"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) setCartOpen(false);
            }}
          >
            <CartLines />
          </div>
          <Summary />
        </>
      ) : (
        <div
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setCartOpen(false);
          }}
        >
          <EmptyState />
        </div>
      )}
      <Link className="text-link" to="/cart" onClick={() => setCartOpen(false)}>
        {t("View bag page", "عرض صفحة الحقيبة")}
        <ArrowUpRight size={15} />
      </Link>
    </Overlay>
  ) : null;
}
export function Toast() {
  const { toast, storageUnavailable, t } = useStore();
  return (
    <>
      <div className="toast-announcer" role="status" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast"
              key={toast}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <Check size={17} />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {storageUnavailable && (
        <div className="storage-notice" role="status">
          {t(
            "Storage is unavailable. Your bag is saved for this visit only.",
            "التخزين غير متاح. تُحفظ حقيبتك لهذه الزيارة فقط.",
          )}
        </div>
      )}
    </>
  );
}
export function BackLink() {
  const { t } = useStore();
  return (
    <Link className="text-link back-link" to="/shop">
      <ArrowLeft size={16} />
      {t("Back to the menu", "العودة إلى القائمة")}
    </Link>
  );
}
