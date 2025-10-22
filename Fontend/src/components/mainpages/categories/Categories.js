import React, { useState, useContext } from "react";
import { GlobalState } from "../../../GlobalState";
import axios from "axios";

function Categories() {
    const state = useContext(GlobalState);
    const [categories] = state.categoriesAPI.categories;
    const [category, setCategory] = useState("");
    const [token] = state.token;
    const [callback, setCallback] = state.categoriesAPI.callback;
    const [onEdit, setOnEdit] = useState(false);
    const [id, setID] = useState("");

    const createCategory = async (e) => {
        e.preventDefault();
        try {
            if (onEdit) {
                const res = await axios.put(
                    `/api/category/${id}`,
                    { name: category },
                    {
                        headers: { Authorization: token },
                    }
                );
                alert(res.data.msg);
            } else {
                const res = await axios.post(
                    "/api/category",
                    { name: category },
                    {
                        headers: { Authorization: token },
                    }
                );
                alert(res.data.msg);
            }
            setOnEdit(false);
            setCategory("");
            setCallback(!callback);
        } catch (err) {
            alert(err.response.data.msg);
        }
    };

    const editCategory = (id, name) => {
        setID(id);
        setCategory(name);
        setOnEdit(true);
    };

    const deleteCategory = async (id) => {
        try {
            const res = await axios.delete(`/api/category/${id}`, {
                headers: { Authorization: token },
            });
            alert(res.data.msg);
            setCallback(!callback);
        } catch (err) {
            alert(err.response.data.msg);
        }
    };

    return (
        <div className="categories-container">
            <h2 className="form-title">
                {onEdit ? "Update Category" : "Add Category"}
            </h2>
            <form onSubmit={createCategory} className="category-form">
                <div className="form-row">
                    <label htmlFor="category">Category</label>
                    <input
                        type="text"
                        name="category"
                        placeholder="Enter category name"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-submit">
                        {onEdit ? "Update" : "Create"}
                    </button>
                </div>
            </form>

            <div className="category-list">
                {categories.map((category) => (
                    <div className="category-row" key={category._id}>
                        <p>{category.name}</p>
                        <div className="actions">
                            <button
                                className="btn-edit"
                                onClick={() =>
                                    editCategory(category._id, category.name)
                                }
                            >
                                Edit
                            </button>
                            <button
                                className="btn-delete"
                                onClick={() => deleteCategory(category._id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Categories;
