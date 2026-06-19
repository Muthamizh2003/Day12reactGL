import { useSelector, useDispatch } from "react-redux";
import { addProduct } from "../redux/productSlice";

function ProductList() {

  const products = useSelector(
    state => state.product.products
  );

  const dispatch = useDispatch();

  const addNewProduct = () => {

    dispatch(
      addProduct({
        id: Date.now(),
        name: "New Product"
      })
    );
  };

  return (
    <div>

      <h2>Redux Toolkit Demo</h2>

      <button onClick={addNewProduct}>
        Add Product
      </button>

      <ul>
        {
          products.map(product => (
            <li key={product.id}>
              {product.name}
            </li>
          ))
        }
      </ul>

    </div>
  );
}

export default ProductList;