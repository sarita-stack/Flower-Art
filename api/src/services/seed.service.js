import Category from "../models/category.model.js";

const defaultCategoryNames = [
  "Poola Jada",
  "Flower Jewellery",
  "Garlands",
  "FreshFloralVeni / SpecialVeni",
  "Floral Umbrella",
  "Pandiri",
  "Aarthi Plate-decor",
  "Trey Docor",
];

const toSlug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const seedDefaultCategories = async () => {
  const currentCount = await Category.countDocuments();
  if (currentCount > 0) {
    return;
  }

  const payload = defaultCategoryNames.map((name) => ({
    name,
    slug: toSlug(name),
  }));

  await Category.insertMany(payload);
  console.log("Default categories seeded");
};