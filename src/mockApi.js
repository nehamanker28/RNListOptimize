
import { categories } from "./mockData";

const generateMockProducts = () => {
  const products = [];

  categories.forEach((category) => {
    for (let i = 1; i <= 1000; i++) {
      products.push({
        id: `${category.id}-${i}`,
        title: `${category.name} Product ${i}`,
        description: `Description for ${category.name} Product ${i}`,
        category: category.id,
        price: Number((Math.random() * 1000 + 100).toFixed(2)),
        rating: Number((Math.random() * 4 + 1).toFixed(1)),
        stock: Math.floor(Math.random() * 100),
        thumbnail: `https://picsum.photos/seed/${category.id}-${i}/200/200`,
      });
    }
  });

  return products;
};

// Generate all products once when this module loads
const products = generateMockProducts();

console.log("Total products generated:", products.length);

export const mockApi = {
  fetchProducts: async ({
    category,
    page = 1,
    pageSize = 20,
  }) => {
    // Simulate API delay
  //  await new Promise((resolve) => setTimeout(resolve, 500));

    // Filter products by category
    const filteredProducts = products.filter(
      (product) => product.category === category
    );

    // Calculate pagination
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    const paginatedProducts = filteredProducts.slice(
      startIndex,
      endIndex
    );

    return {
      data: paginatedProducts,
      page,
      pageSize,
      total: filteredProducts.length,
      hasMore: endIndex < filteredProducts.length,
    };
  },
  getCategories: async()=>{
    await new Promise((resolve) => setTimeout(resolve, 500));
    return categories;
  }
};
