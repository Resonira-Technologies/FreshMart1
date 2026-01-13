import { useState } from 'react';
import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    Users,
    TrendingUp,
    DollarSign,
    Plus,
    Search,
    MoreVertical,
    Edit,
    Trash2
} from 'lucide-react';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';

const Admin = () => {
    const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');
    const [searchQuery, setSearchQuery] = useState('');

    // Mock Stats
    const stats = [
        { title: 'Total Sales', value: '  ر.ق 45,231', icon: DollarSign, change: '+12.5%', color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Total Orders', value: '1,205', icon: ShoppingBag, change: '+8.2%', color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'New Users', value: '342', icon: Users, change: '+5.4%', color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Active Items', value: products.length.toString(), icon: Package, change: '0%', color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    // Mock Orders
    const orders = [
        { id: '#ORD-7721', user: 'Rahul Sharma', items: 5, total: '  ر.ق 450', status: 'Delivered', date: 'Today, 10:30 AM' },
        { id: '#ORD-7722', user: 'Priya Singh', items: 12, total: '  ر.ق 1,240', status: 'Processing', date: 'Today, 11:15 AM' },
        { id: '#ORD-7723', user: 'Amit Kumar', items: 2, total: '  ر.ق 120', status: 'Pending', date: 'Today, 11:45 AM' },
        { id: '#ORD-7724', user: 'Sneha Gupta', items: 8, total: '  ر.ق 890', status: 'Cancelled', date: 'Yesterday' },
        { id: '#ORD-7725', user: 'Vikram Malhotra', items: 3, total: '  ر.ق 210', status: 'Delivered', date: 'Yesterday' },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'Processing': return 'bg-blue-100 text-blue-700';
            case 'Pending': return 'bg-yellow-100 text-yellow-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="min-h-screen bg-muted/30 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col">
                <div className="p-6 border-b border-border">
                    <h1 className="font-display text-2xl font-bold flex items-center gap-2">
                        <LayoutDashboard className="w-6 h-6 text-primary" />
                        Admin
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'
                            }`}
                    >
                        <TrendingUp className="w-5 h-5" />
                        Overview
                    </button>
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'products' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'
                            }`}
                    >
                        <Package className="w-5 h-5" />
                        Products
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'
                            }`}
                    >
                        <ShoppingBag className="w-5 h-5" />
                        Orders
                    </button>
                    <button
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
                    >
                        <Users className="w-5 h-5" />
                        Customers
                    </button>
                </nav>

                <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                            A
                        </div>
                        <div>
                            <p className="text-sm font-medium">Admin User</p>
                            <p className="text-xs text-muted-foreground">Store Manager</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex items-center justify-between mb-8 md:hidden">
                    <h1 className="font-display text-2xl font-bold flex items-center gap-2">
                        <LayoutDashboard className="w-6 h-6 text-primary" />
                        Admin
                    </h1>
                </header>

                {activeTab === 'overview' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                        <h2 className="text-2xl font-bold">Dashboard Overview</h2>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 rounded-lg ${stat.bg}`}>
                                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                        </div>
                                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                            }`}>
                                            {stat.change}
                                        </span>
                                    </div>
                                    <h3 className="text-muted-foreground text-sm font-medium">{stat.title}</h3>
                                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                            <h3 className="text-lg font-bold mb-4">Recent Orders</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                                        <tr>
                                            <th className="px-4 py-3 rounded-tl-lg">Order ID</th>
                                            <th className="px-4 py-3">Customer</th>
                                            <th className="px-4 py-3">Items</th>
                                            <th className="px-4 py-3">Total</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3 rounded-tr-lg">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.map((order) => (
                                            <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                                                <td className="px-4 py-3 font-medium text-primary">{order.id}</td>
                                                <td className="px-4 py-3">{order.user}</td>
                                                <td className="px-4 py-3">{order.items} items</td>
                                                <td className="px-4 py-3 font-bold">{order.total}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-muted-foreground">{order.date}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <h2 className="text-2xl font-bold">Product Inventory</h2>
                            <Button className="gap-2">
                                <Plus className="w-4 h-4" />
                                Add Product
                            </Button>
                        </div>

                        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                            {/* Filter Bar */}
                            <div className="p-4 border-b border-border flex gap-4">
                                <div className="relative flex-1 max-w-sm">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        className="w-full pl-9 pr-4 h-10 rounded-md border border-input bg-background/50 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                                        <tr>
                                            <th className="px-4 py-3">Product</th>
                                            <th className="px-4 py-3">Category</th>
                                            <th className="px-4 py-3">Price</th>
                                            <th className="px-4 py-3">Stock</th>
                                            <th className="px-4 py-3 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.slice(0, 10).map((product) => (
                                            <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-3">
                                                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover" />
                                                        <div>
                                                            <p className="font-medium line-clamp-1">{product.name}</p>
                                                            <p className="text-xs text-muted-foreground">{product.brand}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded text-xs">
                                                        {product.category}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 font-medium">  ر.ق {product.price}</td>
                                                <td className="px-4 py-3">
                                                    {product.inStock ? (
                                                        <span className="text-green-600 flex items-center gap-1 text-xs font-medium">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                                            In Stock
                                                        </span>
                                                    ) : (
                                                        <span className="text-red-600 flex items-center gap-1 text-xs font-medium">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-red-600" />
                                                            Out of Stock
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                        <h2 className="text-2xl font-bold">Orders Management</h2>
                        <div className="bg-card p-12 text-center rounded-xl border border-dashed border-border">
                            <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium">Full Order List</h3>
                            <p className="text-muted-foreground">Showing simplified list in Dashboard Overview for now.</p>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default Admin;
