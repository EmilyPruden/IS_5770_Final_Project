const { IsNull, Not } = require("typeorm");
const postgres = require("../app-data-source");
const ProductTable = require("../entities/Products.entities");

const productRepo = postgres.manager.getRepository(ProductTable);

// GET /products
const index = async (req, res) => {
  const products = await productRepo.find({
    order: { id: "ASC" },
  });
  res.render("Product/index", {
    title: "All Products",
    products
  });
};

// GET /products/:id
const show = async (req, res) => {
  const product = await productRepo.findOneBy({ id: req.params.id });
  if (!product) {
    return res.status(404).render("Product/not-found", { title: "Product Not Found" });
  }
  const related = await productRepo.find({
    where: { category: { id: product.category.id }, id: Not(product.id) },
    take: 4,
  });
  res.render("Product/show", { title: product.name, product, related, notice: req.query.notice });
};

module.exports = { index, show };
