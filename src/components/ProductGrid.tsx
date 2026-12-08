
"use client";

import type { PointerEvent } from "react";
import { useLang } from "@/lib/lang";
import { useCart } from "@/lib/cart";
import { products, type Product } from "@/lib/products";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

function ProductCard({
  product,
  index,
  lang,
  quantity,
  onAdd,
}: {
  product: Product;
  index: number;
  lang: "nl" | "en";
  quantity: number;
  onAdd: (id: number) => void;
}) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [8, -8]),
    { stiffness: 180, damping: 18 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    { stiffness: 180, damping: 18 }
  );

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const formatter = new Intl.NumberFormat(
    lang === "nl" ? "nl-NL" : "en-IE",
    { style: "currency", currency: "EUR" }
  );

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1000 }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151515] transition-colors duration-300 hover:border-cyan-400/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#202020]">
        <motion.img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          whileHover={reduceMotion ? undefined : { scale: 1.09 }}
          transition={{ duration: 0.5 }}
          className="h-full w-full object-cover"
        />

        <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
          #{index + 1} BESTSELLER
        </span>

        <span className="absolute bottom-3 right-3 rounded-full bg-cyan-400/90 px-3 py-1 text-xs font-semibold text-black">
          {product.category[lang]}
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-white">
          {product.name[lang]}
        </h3>

        <p className="mt-2 min-h-[40px] text-sm leading-6 text-[#999999]">
          {product.description[lang]}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-cyan-300">
            {formatter.format(product.price)}
          </span>

          <button
            type="button"
            onClick={() => onAdd(product.id)}
            className="rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition-all duration-300 hover:bg-cyan-400 hover:text-black"
          >
            {quantity > 0
              ? lang === "nl"
                ? `In winkelwagen (${quantity})`
                : `In cart (${quantity})`
              : lang === "nl"
                ? "In winkelwagen"
                : "Add to cart"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductGrid({
  mode: _mode = "order",
}: {
  mode?: "cart-demo" | "order";
}) {
  void _mode;

  const lang = useLang().lang;
  const { items, addToCart } = useCart();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => {
        const cartItem = items.find(
          (item) => item.productId === product.id
        );

        return (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            lang={lang}
            quantity={cartItem?.quantity ?? 0}
            onAdd={addToCart}
          />
        );
      })}
    </div>
  );
}
