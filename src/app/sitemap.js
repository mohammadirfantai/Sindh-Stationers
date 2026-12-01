import { productSlugs } from "./products/product-data";

export default function sitemap() {
  return [
    {
      url: "https://sindhstationers.com/",
    },
    ...productSlugs.map((slug) => ({
      url: `https://sindhstationers.com/products/${slug}`,
    })),
  ];
}
