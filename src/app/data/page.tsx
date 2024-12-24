import apiService from "../../api/apiService";
import { formatDate } from "../../utils/date";
import "./styles.scss";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const { get } = apiService;
  try {
    const product = await get("/data");
    console.log("product", product);

    return (
      <div className="container-vertical py-md">
        {product?.map((product) => (
          <div key={product?.id}>
            <h1>Product: {product.name}</h1>
            <p style={{ color: "red" }}>{formatDate(product.createdAt)}</p>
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
