import productModel from "../Model/productModel";

export const getAllProducts = async () => {
  return await productModel.find();
};

export const seedIntialProduct = async () => {
  try {
    const products = [
      {
        title: "test product ",
        image: "image1",
        price: 10,
        stock: 20,
      },
    ];
    const existingproducts = await productModel.find();
    if (existingproducts.length === 0) {
      await productModel.insertMany(products);
    }
  } catch (error) {
    console.error("connot see database", error);
  }
};
