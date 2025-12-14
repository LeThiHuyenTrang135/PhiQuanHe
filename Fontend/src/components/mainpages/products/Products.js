import  { useContext, useState } from "react";
import { GlobalState } from "../../../GlobalState";
import ProductItem from "../utils/productitem/ProductItem";
import Loading from "../utils/loading/Loading";
import axios from "axios";
import Filters from "./Filters";
import LoadMore from "./LoadMore";
import Hero from "../../hero/Hero";
import Banner from "../../banner/Banner";
import Instagram from "../../home/Instagram";
import LatestBlog from "../../home/LatestBlog";
import Footer from "../../footer/Footer";

function Products() {
    const state = useContext(GlobalState);
    const [products, setProducts] = state.productsAPI.products;
    const [isAdmin] = state.userAPI.isAdmin;
    const [token] = state.token;
    const [callback, setCallback] = state.productsAPI.callback;
    const [loading, setLoading] = useState(false);
    const [isCheck, setIsCheck] = useState(false);

    const handleCheck = (id) => {
        products.forEach((product) => {
            if (product._id === id) product.checked = !product.checked;
        });
        setProducts([...products]);
    };

    const deleteProduct = async (id, public_id) => {
        try {
            setLoading(true);
            const destroyImg = await axios.post(
                "/api/destroy",
                { public_id },
                {
                    headers: { Authorization: token },
                }
            );
            const deleteProduct = await axios.delete(`/api/products/${id}`, {
                headers: { Authorization: token },
            });

            await destroyImg;
            await deleteProduct;
            setCallback(!callback);
            setLoading(false);
        } catch (err) {
            alert(err.response.data.msg);
        }
    };

    const checkAll = () => {
        products.forEach((product) => {
            product.checked = !isCheck;
        });
        setProducts([...products]);
        setIsCheck(!isCheck);
    };

    const deleteAll = () => {
        products.forEach((product) => {
            if (product.checked)
                deleteProduct(product._id, product.images.public_id);
        });
    };

    if (loading)
        return (
            <div>
                <Loading />
            </div>
        );

    return (
        <>
        <div id="product-section">
        <Hero />
      {/* BANNER SLIDER */}
  

      {/* GRID SẢN PHẨM CŨ – GIỮ NGUYÊN */}
            <Filters />

            {isAdmin && (
                <div className="delete-all">
                    <span>
                        <span>Select all</span>
                        <input
                            type="checkbox"
                            checked={isCheck}
                            onChange={checkAll}
                        />
                        <button onClick={deleteAll}>Delete All</button>
                    </span>
                </div>
            )}
    <Banner products={products.slice(0, 8)} />
            <LoadMore />
            {products.length === 0 && <Loading />}
            </div>
             <Instagram />
    <LatestBlog />

    <Footer />
        </>
    );
}

export default Products;
