import { motion } from "framer-motion";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa6";
import { featuredProducts } from "../../data/catalog";
import { useStoreProducts } from "../../hooks/useStoreProducts";
import { useQuickView } from "../../hooks/useQuickView";
import { addToCart } from "../../lib/cart";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";

export default function FeaturedProducts() {
  const products = useStoreProducts(featuredProducts, 8);
  const { open: openQuickView } = useQuickView();

  return (
    <Section id="featured">
      <SectionHeading
        eyebrow="Handpicked"
        title="Featured Products"
        subtitle="The pieces our community is loving right now."
        action={
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3"
          >
            View all <FaArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
          >
            <ProductCard
              product={product}
              onAddToCart={(p) => addToCart(p.id, p.name)}
              onQuickView={openQuickView}
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
