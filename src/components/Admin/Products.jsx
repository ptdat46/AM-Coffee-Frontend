import { useState, useEffect } from 'react';
import { adminApi } from '../../utils/api';
import { FaPlus, FaSync, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function Products() {
    const [isLoading, setIsLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [addForm, setAddForm] = useState({
        name: '',
        description: '',
        price: '',
        image: null,
    });
    const [idToDelete, setIdToDelete] = useState(null);
    const [preview, setPreview] = useState(null);
    const canSave = addForm.name.trim() && addForm.price !== '' && Number(addForm.price) >= 0 && addForm.image;

    const fetchProducts = async () => {
        setIsLoading(true);
        const response = await adminApi.getAllProducts();
        if (response.success) {
            const list = Array.isArray(response.data) ? response.data : (response.data?.data || []);
            setProducts(list);
        } else {
            toast.error(response.error || 'Không tải được sản phẩm');
        }
        setIsLoading(false);
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleInput = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image') {
            const file = files[0];
            setAddForm(f => ({ ...f, image: file }));
            setPreview(file ? URL.createObjectURL(file) : null);
        } else {
            setAddForm(f => ({ ...f, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!addForm.image) {
            toast.error('Vui lòng chọn ảnh');
            return;
        }
        const formData = new FormData();
        formData.append('name', addForm.name);
        formData.append('description', addForm.description);
        formData.append('price', addForm.price);
        formData.append('image', addForm.image);
        const res = await adminApi.addProduct(formData);
        if (res.success) {
            toast.success('Thêm sản phẩm thành công');
            setIsAdding(false);
            setAddForm({ name: '', description: '', price: '', image: null });
            setPreview(null);
            fetchProducts();
        } else {
            toast.error(res.error || 'Thêm sản phẩm thất bại');
        }
    };

    const handleDelete = async (id) => {
        // Use the provided id directly to avoid async state lag
        setIdToDelete(id);
        console.log('Deleting product with id:', id);
        const response = await adminApi.deleteProduct(id);
        if (response.success) {
            toast.success('Xoá sản phẩm thành công');
            setProducts(list => list.filter(p => p.id !== id));
        } else {
            if (response.status === 409) {
                toast.error('Không thể xoá: sản phẩm đang liên kết bài viết');
            } else {
                toast.error(response.error || 'Xoá sản phẩm thất bại');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="p-8 flex flex-col items-center justify-center h-96">
                <h1 className="text-2xl font-bold text-[#1e3932] mb-8">Danh sách sản phẩm</h1>
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#1e3932] border-t-transparent" />
                <div className="mt-4 text-[#1e3932] font-medium">Đang tải dữ liệu...</div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="flex items-center mb-6">
                <h1 className="text-2xl font-bold text-[#1e3932]">Danh sách sản phẩm</h1>
                <button
                    type="button"
                    className="ml-3 p-2 rounded-full bg-[#1e3932] text-white hover:bg-[#274d3c]"
                    onClick={() => setIsAdding(true)}
                    aria-label="Thêm sản phẩm"
                >
                    <FaPlus />
                </button>
                <button
                    type="button"
                    className="ml-2 p-2 rounded-full bg-[#1e3932] text-white hover:bg-[#274d3c]"
                    onClick={fetchProducts}
                    aria-label="Tải lại"
                >
                    <FaSync />
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full bg-[#f3f1e7] rounded shadow mb-6 text-[#1e3932]">
                    <thead>
                        <tr className="bg-[#edead8]">
                            <th className="px-4 py-2 text-center">Tên</th>
                            <th className="px-4 py-2 text-center">Ảnh</th>
                            <th className="px-4 py-2 text-center">Mô tả</th>
                            <th className="px-4 py-2 text-center">Giá</th>
                            <th className="px-4 py-2 text-center">Điều khiển</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id} className="border-b">
                                <td className="px-4 py-2 text-center font-medium">{p.name}</td>
                                <td className="px-4 py-2 text-center">
                                    {p.image_url ? (
                                        <img src={p.image_url} alt={p.name} className="h-14 w-14 object-cover rounded mx-auto" />
                                    ) : (
                                        <span>-</span>
                                    )}
                                </td>
                                <td className="px-4 py-2 text-center max-w-xs truncate" title={p.description}>{p.description || '-'}</td>
                                <td className="px-4 py-2 text-center">{new Intl.NumberFormat('vi-VN', { style:'currency', currency:'VND'}).format(p.price)}</td>
                                <td className="px-4 py-2 text-center">
                                    <button
                                        className="p-2 rounded hover:bg-[#edead8]"
                                        onClick={() => {
                                            if (confirm('Xoá sản phẩm này?')) handleDelete(p.id);
                                        }}
                                    >
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {!products.length && (
                            <tr><td colSpan="5" className="py-6 text-center">Không có sản phẩm</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
            {isAdding && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-[#f3f1e7] w-full max-w-lg rounded-xl shadow-xl border border-[#edead8]">
                        <div className="px-6 py-4 border-b border-[#edead8]">
                            <h3 className="text-xl font-semibold text-[#1e3932]">Thêm sản phẩm</h3>
                        </div>
                        <form className="px-6 py-5 space-y-4" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Tên sản phẩm</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={addForm.name}
                                        onChange={handleInput}
                                        className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                                        placeholder="Nhập tên sản phẩm"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Mô tả</label>
                                    <textarea
                                        name="description"
                                        value={addForm.description}
                                        onChange={handleInput}
                                        rows={3}
                                        className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                                        placeholder="Mô tả ngắn về sản phẩm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Giá (VND)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        min="0"
                                        step="1000"
                                        value={addForm.price}
                                        onChange={handleInput}
                                        className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                                        placeholder="Ví dụ: 35000"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Ảnh</label>
                                    <input
                                        id="product-image"
                                        type="file"
                                        name="image"
                                        accept="image/*"
                                        onChange={handleInput}
                                        className="hidden"
                                        required
                                    />
                                    <div className="flex items-center gap-3">
                                        <label
                                            htmlFor="product-image"
                                            className="inline-flex items-center px-4 py-2 rounded-md bg-[#1e3932] text-[#f3f1e7] hover:bg-[#274d3c] cursor-pointer shadow transition-colors"
                                            role="button"
                                            tabIndex={0}
                                        >
                                            Chọn ảnh
                                        </label>
                                        <span className="text-sm text-[#1e3932] truncate max-w-[220px]">
                                            {addForm.image ? addForm.image.name : 'Chưa chọn ảnh'}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#1e3932]/70 mt-1">Hỗ trợ JPEG, JPG, PNG, GIF. Kích thước tối đa 5MB.</p>
                                    {preview && <img src={preview} alt="preview" className="mt-3 h-32 w-32 object-cover rounded" />}
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t border-[#edead8]">
                                <button
                                    type="button"
                                    className="px-4 py-2 rounded-md bg-gray-200 text-[#1e3932] hover:bg-gray-300"
                                    onClick={() => { setIsAdding(false); setPreview(null); }}
                                >Huỷ</button>
                                <button
                                    type="submit"
                                    disabled={!canSave}
                                    className={`px-4 py-2 rounded-md ${canSave ? 'bg-[#1e3932] hover:bg-[#274d3c] cursor-pointer' : 'bg-gray-400 cursor-not-allowed'} text-[#f3f1e7]`}
                                >Lưu</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
