import apiService from "../api/apiService";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const { get } = apiService;
  try {
    const product = await get("/products");
    console.log("product", product);

    return (
      <div>
        {product?.map((product) => (
          <div key={product?.id}>
            <h1>Product: {product.productName}</h1>
            <p>{product.price}</p>
          </div>
        ))}
      </div>
    );
  } catch (error) {
    console.error(`Error fetching product with ID ${params.id}:`, error);

    return (
      <div>
        <h1>Product Not Found</h1>
        <p>Could not load the requested product.</p>
      </div>
    );
  }
}
