import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { GlobalState } from "../../../GlobalState";
import Loading from "../utils/loading/Loading";
import { useNavigate, useParams } from "react-router-dom";

const initialState = {
    product_id: "",
    title: "",
    price: 0,
    description: "",
    content: "",
    category: "",
    _id: "",
};

function CreateProduct() {
    const state = useContext(GlobalState);
    const [product, setProduct] = useState(initialState);
    const [categories] = state.categoriesAPI.categories;
    const [images, setImages] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isAdmin] = state.userAPI.isAdmin;
    const [token] = state.token;
    const history = useNavigate();
    const param = useParams();
    const [products] = state.productsAPI.products;
    const [onEdit, setOnEdit] = useState(false);
    const [callback, setCallback] = state.productsAPI.callback;

    useEffect(() => {
        if (param.id) {
            setOnEdit(true);
            products.forEach((product) => {
                if (product._id === param.id) {
                    setProduct(product);
                    setImages(product.images);
                }
            });
        } else {
            setOnEdit(false);
            setProduct(initialState);
            setImages(false);
        }
    }, [param.id, products]);

    const handleUpload = async (e) => {
        e.preventDefault();
        try {
            if (!isAdmin) return alert("You're not an admin");
            const file = e.target.files[0];

            if (!file) return alert("File not exits.");
            if (file.size > 1024 * 1024) return alert("Size too large!");
            if (file.type !== "image/jpeg" && file.type !== "image/png")
                return alert("File format is incorrect.");

            let formData = new FormData();
            formData.append("file", file);

            setLoading(true);
            const res = await axios.post("/api/upload", formData, {
                headers: {
                    "content-type": "multipart/form-data",
                    Authorization: token,
                },
            });

            setLoading(false);
            setImages(res.data);
        } catch (e) {
            alert(e.response.data.msg);
        }
    };

    const handleDestroy = async () => {
        try {
            if (!isAdmin) return alert("You're not an admin");
            setLoading(true);
            await axios.post(
                "/api/destroy",
                { public_id: images.public_id },
                { headers: { Authorization: token } }
            );
            setLoading(false);
            setImages(false);
        } catch (e) {
            alert(e.response.data.msg);
        }
    };

    const handleChangeInput = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (!isAdmin) return alert("You're not an admin");
            if (!images) return alert("No Image Upload");

            if (onEdit) {
                await axios.put(
                    `/api/products/${product._id}`,
                    { ...product, images },
                    { headers: { Authorization: token } }
                );
                alert("Sản phẩm đã được cập nhật thành công!");
            } else {
                await axios.post(
                    "/api/products",
                    { ...product, images },
                    { headers: { Authorization: token } }
                );
                alert("Sản phẩm đã được thêm thành công!");
            }
            setCallback(!callback);
            history("/");
        } catch (e) {
            alert(e.response.data.msg);
        }
    };

    return (
        <div className="product-container">
            <form onSubmit={handleSubmit} className="product-form">
                <h2
                    style={{
                        textAlign: "center",
                        marginBottom: "20px",
                        color: "#333",
                    }}
                >
                    Add Product
                </h2>

                {/* Product ID */}
                <div className="form-row">
                    <label htmlFor="product_id">ID</label>
                    <input
                        type="text"
                        name="product_id"
                        id="product_id"
                        value={product.product_id}
                        onChange={handleChangeInput}
                        required
                    />
                </div>

                {/* Categories dưới Product ID */}
                <div className="form-row">
                    <label htmlFor="categories">Categories</label>
                    <select
                        name="category"
                        value={product.category}
                        onChange={handleChangeInput}
                        required
                    >
                        <option value="">Select a category</option>
                        {categories.map((category) => (
                            <option key={category._id} value={category._id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Title */}
                <div className="form-row">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        name="title"
                        id="title"
                        value={product.title}
                        onChange={handleChangeInput}
                        required
                    />
                </div>

                {/* Price */}
                <div className="form-row">
                    <label htmlFor="price">Price</label>
                    <input
                        type="number"
                        name="price"
                        id="price"
                        value={product.price}
                        onChange={handleChangeInput}
                        required
                    />
                </div>

                {/* Description */}
                <div className="form-row">
                    <label htmlFor="description">Description</label>
                    <textarea
                        name="description"
                        id="description"
                        rows="5"
                        value={product.description}
                        onChange={handleChangeInput}
                        required
                    ></textarea>
                </div>

                {/* Content */}
                <div className="form-row">
                    <label htmlFor="content">Content</label>
                    <textarea
                        name="content"
                        id="content"
                        rows="7"
                        value={product.content}
                        onChange={handleChangeInput}
                        required
                    ></textarea>
                </div>

                {/* Image */}
                <div className="form-row">
                    <label>Image</label>
                    <div className="product-upload">
                        <input
                            type="file"
                            name="file"
                            onChange={handleUpload}
                        />
                        {loading ? (
                            <div>Đang tải...</div>
                        ) : (
                            images && (
                                <div className="file-img">
                                    <img src={images.url} alt="Product" />
                                    <span onClick={handleDestroy}>&times;</span>
                                </div>
                            )
                        )}
                    </div>
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn-submit">
                    {onEdit ? "Update" : "Create"}
                </button>
            </form>
        </div>
    );
}

export default CreateProduct;
