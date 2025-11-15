import { useState, useEffect } from 'react';
import { editorApi, api } from '../../utils/api';

export default function EditorPostForm({ onPostCreated }) {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        product_id: '',
    });
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [productsLoading, setProductsLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setProductsLoading(true);
            const response = await api.get('/products');
            if (response.success && response.data) {
                setProducts(response.data);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
            setError('Lỗi khi tải danh sách sản phẩm');
        } finally {
            setProductsLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!formData.title.trim() || !formData.content.trim() || !formData.product_id) {
            setError('Vui lòng điền đầy đủ tất cả các trường');
            return;
        }

        try {
            setLoading(true);
            const response = await editorApi.addPost(formData);

            if (response.success) {
                setSuccess('Bài viết đã được tạo thành công!');
                setFormData({
                    title: '',
                    content: '',
                    product_id: '',
                });
                setTimeout(() => {
                    onPostCreated?.();
                }, 1500);
            } else {
                setError(response.error || 'Lỗi khi tạo bài viết');
            }
        } catch (error) {
            console.error('Error creating post:', error);
            setError('Lỗi khi tạo bài viết');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-green-900 mb-6">Tạo Bài Viết Mới</h2>

            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tiêu đề <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Nhập tiêu đề bài viết"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
                        disabled={loading}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Sản phẩm <span className="text-red-500">*</span>
                    </label>
                    <select
                        name="product_id"
                        value={formData.product_id}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 bg-white"
                        disabled={loading || productsLoading}
                    >
                        <option value="">
                            {productsLoading ? 'Đang tải...' : 'Chọn sản phẩm'}
                        </option>
                        {products.map((product) => (
                            <option key={product.id} value={product.id}>
                                {product.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nội dung <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Nhập nội dung bài viết"
                        rows="8"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 resize-none"
                        disabled={loading}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || productsLoading}
                    className={`w-full px-6 py-3 rounded-lg font-semibold text-white transition-colors ${
                        loading || productsLoading
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-green-600 hover:bg-green-700'
                    }`}
                >
                    {loading ? 'Đang tạo...' : 'Tạo Bài Viết'}
                </button>
            </form>
        </div>
    );
}
