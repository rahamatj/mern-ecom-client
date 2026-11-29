const productImageModules = import.meta.glob("../assets/images/product-*.jpg", {
  eager: true,
  import: "default",
});

const productImages = Object.fromEntries(
  Object.entries(productImageModules).map(([path, image]) => {
    const number = path.match(/product-(\d+)/)?.[1];
    return [Number(number), image];
  }),
);

export function getProductImage(image, fallbackIndex = 0) {
  if (typeof image === "string" && image.trim()) {
    const filename = image.split("/").pop();
    const localNumber = filename?.match(/^product-(\d+)/)?.[1];

    if (localNumber) {
      return productImages[Number(localNumber)] ||
        productImages[(fallbackIndex % 16) + 1];
    }

    if (!image.includes("example.com") && !image.startsWith("/")) {
      return image;
    }
  }

  return productImages[(fallbackIndex % 16) + 1];
}
