import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export default function ProductForm({ onSave, editProduct }) {
  const [form, setForm] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: ''
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editProduct) { setForm(editProduct);}
  }, [editProduct]);

  const validate = () => {
    const errs = {}
    if (!form.name) errs.name = 'Name required'
    if (!form.price) errs.price = 'Price required'
    if (!form.category) errs.category = 'Category required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const submit = () => {
  if (!validate()) {
    toast.error('Please fix form errors')
    return;
  }
  onSave(form);

   if (!editProduct) {
    setForm({
      name: '',
      price: '',
      category: '',
      stock: '',
      description: ''
    });
  }
}


  return (
    <div className="form">
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      {errors.name && <span>{errors.name}</span>}

      <input type="number" placeholder="Price" value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })} />
      {errors.price && <span>{errors.price}</span>}

      <input placeholder="Category" value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })} />
      {errors.category && <span>{errors.category}</span>}

      <input type="number" placeholder="Stock" value={form.stock}
        onChange={e => setForm({ ...form, stock: e.target.value })} />

      <textarea placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })} />

      <button onClick={submit}>
        {editProduct ? 'Update Product' : 'Add Product'}
      </button>
    </div>
  )
}
