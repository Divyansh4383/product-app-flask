import { useEffect, useState, useCallback } from "react";
import SearchFilterBar from "./components/SearchFilterBar";
import ProductTable from "./components/ProductTable";
import Pagination from "./components/Pagination";
import ProductForm from "./components/ProductForm";
import ProductView from "./components/ProductView";
import * as api from "./api";

const PER_PAGE = 5;

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0, has_next: false, has_prev: false });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("id");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);

  const [editingProduct, setEditingProduct] = useState(null); // product being edited, or null
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [flash, setFlash] = useState(null); // { type: 'success'|'error', message }

  const loadProducts = useCallback(async () => {
    try {
      const data = await api.getProducts({
        q: search,
        category,
        sort,
        order,
        page,
        per_page: PER_PAGE,
      });
      setProducts(data.items);
      setMeta({
        page: data.page,
        pages: data.pages,
        total: data.total,
        has_next: data.has_next,
        has_prev: data.has_prev,
      });
    } catch (err) {
      showFlash("error", err.message);
    }
  }, [search, category, sort, order, page]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  // Reset to page 1 whenever search/category/sort changes
  useEffect(() => {
    setPage(1);
  }, [search, category, sort, order]);

  function showFlash(type, message) {
    setFlash({ type, message });
    setTimeout(() => setFlash(null), 3000);
  }

  function handleSort(col) {
    if (sort === col) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSort(col);
      setOrder("asc");
    }
  }

  async function handleSave(form) {
    const payload = {
      name: form.name,
      category: form.category,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity, 10),
    };

    if (editingProduct) {
      await api.updateProduct(editingProduct.id, payload);
      showFlash("success", `"${payload.name}" updated successfully.`);
      setEditingProduct(null);
    } else {
      await api.createProduct(payload);
      showFlash("success", `"${payload.name}" added successfully.`);
      setShowAddForm(false);
    }
    await loadProducts();
    api.getCategories().then(setCategories).catch(() => {});
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    await api.deleteProduct(product.id);
    showFlash("success", `"${product.name}" deleted.`);
    await loadProducts();
  }

  return (
    <div className="app">
      <nav className="navbar">
        <span className="brand">📦 Inventory Manager</span>
      </nav>

      <div className="container">
        {flash && <div className={`alert alert-${flash.type === "error" ? "danger" : "success"}`}>{flash.message}</div>}

        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          onAddClick={() => setShowAddForm(true)}
        />

        <div className="card">
          <ProductTable
            products={products}
            sort={sort}
            order={order}
            onSort={handleSort}
            onEdit={setEditingProduct}
            onDelete={handleDelete}
            onView={setViewingProduct}
          />
        </div>

        <Pagination
          page={meta.page}
          pages={meta.pages}
          total={meta.total}
          hasPrev={meta.has_prev}
          hasNext={meta.has_next}
          onPageChange={setPage}
        />
      </div>

      {(showAddForm || editingProduct) && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onCancel={() => {
            setShowAddForm(false);
            setEditingProduct(null);
          }}
        />
      )}

      {viewingProduct && (
        <ProductView product={viewingProduct} onClose={() => setViewingProduct(null)} />
      )}
    </div>
  );
}
