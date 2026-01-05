import { useState, useEffect, useRef } from 'react'
import productsData from './data/initialProducts'
import ProductTable from './components/ProductTable'
import ProductCard from './components/ProductCard'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'
import ViewToggle from './components/ViewToggle'
import useDebounce from './hooks/useDebounce'
import { toast } from 'react-toastify'
import './styles/global.css'
import './styles/form.css'

const ITEMS_PER_PAGE = 4

export default function App() {

  useEffect(() => {
    const navbar = document.querySelector(".navbar-wrapper");

    if (navbar) {
      const height = navbar.offsetHeight;
      document.body.style.paddingTop = `${height}px`;
    }
  }, []);

  const formRef = useRef(null);
  const [products, setProducts] = useState(productsData)
  const [view, setView] = useState('table')
  const [search, setSearch] = useState('')
  const [editProduct, setEditProduct] = useState(null)
  const [page, setPage] = useState(1)

  const debouncedSearch = useDebounce(search, 500)

  // Filter products by name
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  )

  // Pagination logic
  const start = (page - 1) * ITEMS_PER_PAGE
  const paginatedProducts = filtered.slice(start, start + ITEMS_PER_PAGE)

   const handleEdit = (product) => {
      setEditProduct(product);

      // scroll to form
      setTimeout(() => {
        formRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    };

  // Add or Edit product
  const handleSave = (product) => {
    if (editProduct) {
      setProducts(products.map(p => p.id === product.id ? product : p))
      toast.success('Product updated successfully!')
    } else {
      setProducts([...products, { ...product, id: Date.now() }])
      toast.success('Product added successfully!')
    }
    setEditProduct(null)
  }
  return (
    <>
      <div className="navbar-wrapper">
        <div className="navbar">
          {/* LEFT */}
          <div className="nav-left">
            <h1>Product Management</h1>
          </div>

          {/* CENTER */}
          <div className="nav-center">
            <SearchBar value={search} onChange={setSearch} />
          </div>

          {/* RIGHT */}
          <div className="nav-right">
            <ViewToggle view={view} setView={setView} />
          </div>
        </div>
      </div>


      <div ref={formRef} className="form-section">
        {/* LEFT SIDE IMAGE */}
        <div className="form-image">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/005/992/397/small_2x/electronics-store-that-sells-computers-tv-cellphones-and-buying-home-appliance-product-in-flat-background-illustration-for-poster-or-banner-vector.jpg"
            alt="Product Illustration"
          />
        </div>

        {/* RIGHT SIDE FORM CARD */}
        <div className="form-card">
          <ProductForm onSave={handleSave} editProduct={editProduct} />
        </div>
      </div>

      <div className="container">
        {view === 'table' ? (
          <ProductTable products={paginatedProducts} onEdit={handleEdit} />
        ) : (
          <ProductCard products={paginatedProducts} onEdit={handleEdit} />
        )}

        <Pagination
          total={filtered.length}
          perPage={ITEMS_PER_PAGE}
          current={page}
          onChange={setPage}
        />
      </div>
    </>
  )

}

