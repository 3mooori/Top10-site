
"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";
import { useCart } from "@/lib/cart";
import { products } from "@/lib/products";

export default function CartPage() {
  const lang = useLang().lang;
  const { items, updateQuantity, removeFromCart } = useCart();

  const formatter = new Intl.NumberFormat(
    lang === "nl" ? "nl-NL" : "en-IE",
    { style: "currency", currency: "EUR" }
  );

  const cartProducts = items
    .map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.productId),
    }))
    .filter((item) => item.product !== undefined);

  const subtotal = cartProducts.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <section className="min-h-[70vh] px-4 pb-24 pt-36 sm:px-6">
      <div className="mx-auto max-w-[1000px]">
        <h1 className="heading-3 text-3xl sm:text-5xl">
          {lang === "nl" ? "Winkelwagen" : "Shopping Cart"}
        </h1>

        <p className="mt-3 text-[#999999]">
          {lang === "nl"
            ? "Bekijk en wijzig je geselecteerde producten."
            : "Review and update your selected products."}
        </p>

        {cartProducts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#151515] p-10 text-center">
            <h2 className="text-xl font-semibold">
              {lang === "nl" ? "Je winkelwagen is leeg" : "Your cart is empty"}
            </h2>

            <p className="mt-3 text-[#999999]">
              {lang === "nl"
                ? "Ontdek onze bestsellers en voeg producten toe."
                : "Explore our bestsellers and add some products."}
            </p>

            <Link
              href="/top-10"
              className="mt-6 inline-block rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300"
            >
              {lang === "nl" ? "Bekijk bestsellers" : "Explore bestsellers"}
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {cartProducts.map(({ product, quantity }) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#151515] p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    className="h-28 w-full rounded-xl object-cover sm:w-32"
                  />

                  <div className="min-w-0 flex-1">
                    <h2 className="font-semibold">
                      {product.name[lang]}
                    </h2>

                    <p className="mt-1 text-sm text-[#999999]">
                      {formatter.format(product.price)}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <div className="flex items-center rounded-lg border border-white/15">
                        <button
                          type="button"
                          aria-label={lang === "nl" ? "Aantal verlagen" : "Decrease quantity"}
                          onClick={() =>
                            quantity > 1
                              ? updateQuantity(product.id, quantity - 1)
                              : removeFromCart(product.id)
                          }
                          className="px-3 py-2 text-white hover:text-cyan-300"
                        >
                          −
                        </button>

                        <span className="min-w-8 text-center text-sm">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          aria-label={lang === "nl" ? "Aantal verhogen" : "Increase quantity"}
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="px-3 py-2 text-white hover:text-cyan-300"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-sm text-red-400 hover:text-red-300"
                      >
                        {lang === "nl" ? "Verwijderen" : "Remove"}
                      </button>
                    </div>
                  </div>

                  <p className="font-bold text-cyan-300 sm:text-right">
                    {formatter.format(product.price * quantity)}
                  </p>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-white/10 bg-[#151515] p-6">
              <h2 className="text-lg font-semibold">
                {lang === "nl" ? "Overzicht" : "Order Summary"}
              </h2>

              <div className="mt-6 flex justify-between text-sm text-[#999999]">
                <span>{lang === "nl" ? "Subtotaal" : "Subtotal"}</span>
                <span>{formatter.format(subtotal)}</span>
              </div>

              <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-lg font-bold">
                <span>{lang === "nl" ? "Totaal" : "Total"}</span>
                <span className="text-cyan-300">
                  {formatter.format(subtotal)}
                </span>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#777777]">
                {lang === "nl"
                  ? "Verzendkosten en eventuele belastingen worden later berekend."
                  : "Shipping and any applicable taxes will be calculated later."}
              </p>

              <button
                type="button"
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-xl bg-white/10 px-5 py-3 font-semibold text-white/40"
              >
                {lang === "nl" ? "Afrekenen (binnenkort)" : "Checkout (coming soon)"}
              </button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
