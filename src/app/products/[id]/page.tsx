'use client';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useProducts } from '@/contexts/ProductContext';
import { useCart } from '@/contexts/CartContext';
import { Tab } from '@headlessui/react'; // ติดตั้ง: npm install @headlessui/react
import { Product } from '@/lib/mockData';
import Button from '@/components/UI/Button';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function ProductDetails() {
    const params = useParams();
    const { products } = useProducts();
    const { addToCart } = useCart();
    const product = products.find((p: Product) => p.id === params.id);

    if (!product) return <div className="min-h-screen flex items-center justify-center">ไม่พบสินค้า</div>;

    return (
        <div className="min-h-screen py-12 px-4 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="relative">
                        <Image
                            src={product.image}
                            alt={product.name}
                            width={500}
                            height={600}
                            className="rounded-2xl shadow-2xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="space-y-6">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">{product.name}</h1>
                            <p className="text-3xl font-semibold text-green-600 mb-4">฿{product.price}</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {product.color.map(c => (
                                    <span key={c} className="px-3 py-1 bg-gray-200 rounded-full text-sm">{c}</span>
                                ))}
                                {product.size.map(s => (
                                    <span key={s} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">{s}</span>
                                ))}
                            </div>
                        </div>

                        <Button
                            onClick={() => addToCart(product, 1)}
                            size="lg"
                            className="w-full flex items-center justify-center gap-2"
                        >
                            <PlusIcon className="h-5 w-5" />
                            เพิ่มลงตะกร้า
                        </Button>

                        <Tab.Group>
                            <Tab.List className="flex space-x-1 rounded-xl bg-blue-900/20 p-1 mb-4">
                                {['รายละเอียด', 'สเปค'].map(tab => (
                                    <Tab key={tab} className="w-full py-2.5 text-sm font-medium leading-5 rounded-lg transition-all duration-200 ui-selected:bg-white ui-selected:text-blue-700 ui-not-selected:text-blue-100">
                                        {tab}
                                    </Tab>
                                ))}
                            </Tab.List>
                            <Tab.Panels className="mt-2">
                                <Tab.Panel className="bg-white rounded-xl p-4 shadow-inner">
                                    {product.description}
                                </Tab.Panel>
                                <Tab.Panel className="bg-white rounded-xl p-4 shadow-inner">
                                    <ul className="space-y-2">
                                        <li>วัสดุ: 100% Cotton</li>
                                        <li>ไซส์: {product.size.join(', ')}</li>
                                        <li>สี: {product.color.join(', ')}</li>
                                    </ul>
                                </Tab.Panel>
                            </Tab.Panels>
                        </Tab.Group>
                    </div>
                </div>
            </div>
        </div>
    );
}