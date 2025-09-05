"use client";
import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { 
  Users, 
  ShoppingBag, 
  Package, 
  Settings, 
  LogOut, 
  Eye, 
  Edit, 
  Trash2, 
  X, 
  Calendar,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Clock,
  Truck,
  XCircle,
  AlertCircle,
  Search,
  RefreshCw
} from 'lucide-react';
import { FaIndianRupeeSign } from "react-icons/fa6";

interface User {
  _id: string;
  fullName: string;
  email: string;
  mobile: string;
  address: string;
  pincode: string;
  role: string;
  authProvider: string;
  createdAt: string;
  orderCount?: number;
}

interface Order {
  _id: string;
  orderNumber: string;
  customerInfo: {
    name: string;
    email: string;
    mobile: string;
  };
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    unit: string;
    subtotal: number;
  }[];
  shippingAddress: {
    fullName: string;
    address: string;
    pincode: string;
    landmark?: string;
  };
  orderSummary: {
    subtotal: number;
    deliveryFee: number;
    discount: number;
    total: number;
  };
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

interface DashboardStats {
  totalUsers: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  newUsersToday: number;
  ordersToday: number;
}

const DashboardPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'orders'>('overview');
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
    newUsersToday: 0,
    ordersToday: 0
  });
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const logouthandler = () => {
    localStorage.removeItem("isAdminLoggedIn");
    router.push("/Admin");
  };

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      router.push("/Admin");
    } else {
      fetchDashboardData();
    }
  }, [router]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch users
      const usersResponse = await fetch('/api/admin/users');
      if (usersResponse.ok) {
        const usersData = await usersResponse.json();
        setUsers(usersData.users || []);
      }

      // Fetch orders
      const ordersResponse = await fetch('/api/admin/orders');
      if (ordersResponse.ok) {
        const ordersData = await ordersResponse.json();
        setOrders(ordersData.orders || []);
      }

      // Fetch stats
      const statsResponse = await fetch('/api/admin/stats');
      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData.stats || {
          totalUsers: 0,
          totalOrders: 0,
          pendingOrders: 0,
          totalRevenue: 0,
          newUsersToday: 0,
          ordersToday: 0
        });
      }

    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100 border-green-200';
      case 'shipped': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'processing': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'confirmed': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'pending': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'cancelled': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'shipped': return <Truck className="w-4 h-4" />;
      case 'processing': return <Clock className="w-4 h-4" />;
      case 'confirmed': return <Package className="w-4 h-4" />;
      case 'pending': return <AlertCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setShowUserDetails(true);
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleUpdateOrderStatus = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setShowStatusModal(true);
  };

  const updateOrderStatus = async () => {
    if (!selectedOrder) return;

    try {
      const response = await fetch(`/api/admin/orders/${selectedOrder._id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        // Update local state
        setOrders(orders.map(order => 
          order._id === selectedOrder._id 
            ? { ...order, status: newStatus as any }
            : order
        ));
        setShowStatusModal(false);
        setSelectedOrder(null);
        // Refresh stats
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  const deleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setUsers(users.filter(user => user._id !== userId));
        setShowUserDetails(false);
        // Refresh stats
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  const deleteOrder = async (orderId: string) => {
    if (!confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setOrders(orders.filter(order => order._id !== orderId));
        setShowOrderDetails(false);
        // Refresh stats
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Failed to delete order:', error);
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredUsers = users.filter(user => 
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // User Details Modal
  const UserDetailsModal = ({ user, onClose }: { user: User; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">User Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium">{user.fullName}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Mobile</p>
                  <p className="font-medium">{user.mobile || 'Not provided'}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-500 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium">{user.address || 'Not provided'}</p>
                  {user.pincode && <p className="text-sm text-gray-600">PIN: {user.pincode}</p>}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Joined</p>
                  <p className="font-medium">{formatDate(user.createdAt)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Total Orders</p>
                  <p className="font-medium">{user.orderCount || 0}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t pt-4 flex gap-3">
            <Button color="danger" onClick={() => deleteUser(user._id)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete User
            </Button>
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Order Details Modal
  const OrderDetailsModal = ({ order, onClose }: { order: Order; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
            <p className="text-gray-600">{order.orderNumber}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Customer Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span>{order.customerInfo.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span>{order.customerInfo.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span>{order.customerInfo.mobile}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Order Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Date:</span>
                  <span className="font-medium">{formatDate(order.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment:</span>
                  <span className="font-medium">{order.paymentMethod.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-bold text-lg">{formatCurrency(order.orderSummary.total)}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Items Ordered</h3>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.quantity} {item.unit} × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <span className="font-semibold">{formatCurrency(item.subtotal)}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Shipping Address</h3>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium">{order.shippingAddress.fullName}</p>
              <p className="text-gray-600">{order.shippingAddress.address}</p>
              <p className="text-gray-600">PIN: {order.shippingAddress.pincode}</p>
              {order.shippingAddress.landmark && (
                <p className="text-gray-600">Landmark: {order.shippingAddress.landmark}</p>
              )}
            </div>
          </div>
          
          {order.notes && (
            <div>
              <h3 className="font-semibold text-lg mb-4">Special Notes</h3>
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800">{order.notes}</p>
              </div>
            </div>
          )}
          
          <div className="border-t pt-4 flex gap-3">
            <Button color="primary" onClick={() => handleUpdateOrderStatus(order)}>
              <Edit className="w-4 h-4 mr-2" />
              Update Status
            </Button>
            <Button color="danger" onClick={() => deleteOrder(order._id)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Order
            </Button>
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Status Update Modal
  const StatusUpdateModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <h3 className="text-lg font-semibold mb-4">Update Order Status</h3>
        <div className="space-y-3 mb-6">
          {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(status => (
            <label key={status} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="status"
                value={status}
                checked={newStatus === status}
                onChange={(e) => setNewStatus(e.target.value)}
                className="text-green-600"
              />
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </span>
            </label>
          ))}
        </div>
        <div className="flex gap-3">
          <Button color="primary" onClick={updateOrderStatus}>Update</Button>
          <Button variant="ghost" onClick={() => setShowStatusModal(false)}>Cancel</Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CA</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={fetchDashboardData}
                disabled={loading}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <Button color="danger" onClick={logouthandler}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'overview'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Overview
                </div>
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'users'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Users ({users.length})
                </div>
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'orders'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Orders ({orders.length})
                </div>
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm font-medium">Total Users</p>
                        <p className="text-3xl font-bold">{stats.totalUsers}</p>
                      </div>
                      <Users className="h-10 w-10 text-blue-200" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100 text-sm font-medium">Total Orders</p>
                        <p className="text-3xl font-bold">{stats.totalOrders}</p>
                      </div>
                      <ShoppingBag className="h-10 w-10 text-green-200" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm font-medium">Total Revenue</p>
                        <p className="text-3xl font-bold">{formatCurrency(stats.totalRevenue)}</p>
                      </div>
                      <FaIndianRupeeSign className="h-10 w-10 text-orange-200"/>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-100 text-sm font-medium">Pending Orders</p>
                        <p className="text-3xl font-bold">{stats.pendingOrders}</p>
                      </div>
                      <Clock className="h-10 w-10 text-orange-200" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-teal-100 text-sm font-medium">New Users Today</p>
                        <p className="text-3xl font-bold">{stats.newUsersToday}</p>
                      </div>
                      <Users className="h-10 w-10 text-teal-200" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-pink-100 text-sm font-medium">Orders Today</p>
                        <p className="text-3xl font-bold">{stats.ordersToday}</p>
                      </div>
                      <ShoppingBag className="h-10 w-10 text-pink-200" />
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold mb-2">Product Management</h3>
                    <p className="text-gray-600 mb-4">Add, edit, or remove product</p>
                    <Link href="/Admin/Dashbord/Products">
                      <Button color="primary" className="w-full">
                        <Package className="w-4 h-4 mr-2" />
                        Manage Products
                      </Button>
                    </Link>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold mb-2">User Management</h3>
                    <p className="text-gray-600 mb-4">View and manage user accounts</p>
                    <Button color="primary" className="w-full" onClick={() => setActiveTab('users')}>
                      <Users className="w-4 h-4 mr-2" />
                      View Users
                    </Button>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold mb-2">Order Management</h3>
                    <p className="text-gray-600 mb-4">Track and update order statuses</p>
                    <Button color="primary" className="w-full" onClick={() => setActiveTab('orders')}>
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      View Orders
                    </Button>
                  </div>
                </div>
              </div>
            )}
{/* user tab */}
{activeTab === 'users' && (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
            <p className="text-gray-600">Manage and view all registered users</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full px-4 py-2 shadow-sm border border-gray-200">
              <span className="text-sm font-medium text-gray-600">
                {filteredUsers.length} {filteredUsers.length === 1 ? 'user' : 'users'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Search Bar */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl"></div>
        <div className="relative bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl shadow-lg">
          <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search users by name, email, or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-6 py-5 bg-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all placeholder-gray-500 text-gray-900"
          />
        </div>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-purple-200 rounded-full animate-spin border-t-purple-600"></div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-transparent rounded-full animate-pulse border-t-purple-400"></div>
          </div>
          <p className="mt-6 text-gray-600 font-medium text-lg">Loading users...</p>
        </div>
      ) : filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
          {filteredUsers.map((user) => (
            <div 
              key={user._id} 
              className="group relative bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-3xl p-8 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 transition-all duration-300 hover:border-purple-200/60 min-w-0"
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                {/* User Avatar & Role */}
                <div className="flex flex-col items-center mb-6">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                      <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                        {user.fullName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className={`absolute -top-1 -right-1 px-2.5 py-1 rounded-xl text-xs font-semibold shadow-lg backdrop-blur-sm ${
                      user.role === 'admin' 
                        ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white border border-purple-400/30' 
                        : 'bg-gradient-to-r from-emerald-500 to-green-600 text-white border border-emerald-400/30'
                    }`}>
                      {user.role}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-lg text-gray-900 text-center group-hover:text-purple-600 transition-colors mb-1 line-clamp-1">
                    {user.fullName}
                  </h3>
                  <p className="text-gray-500 text-sm text-center truncate w-full">{user.email}</p>
                </div>

                {/* Contact Information */}
                <div className="bg-gray-50/50 backdrop-blur-sm border border-gray-100/80 rounded-2xl p-4 mb-6 space-y-3">
                  <div className="flex items-center text-sm">
                    <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
                      <Phone className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-gray-700 truncate font-medium">
                      {user.mobile || 'No mobile'}
                    </span>
                  </div>
                  
                  <div className="flex items-start text-sm">
                    <div className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-gray-700 leading-relaxed line-clamp-2">
                      {user.address || 'No address provided'}
                    </span>
                  </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-blue-50/80 to-cyan-50/80 backdrop-blur-sm border border-blue-100/60 rounded-2xl p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                    </div>
                    <p className="text-xs text-gray-600 mb-1 font-medium">Member Since</p>
                    <p className="text-sm font-bold text-gray-800 whitespace-nowrap"> {new Date(user.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })}</p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-orange-50/80 to-yellow-50/80 backdrop-blur-sm border border-orange-100/60 rounded-2xl p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <ShoppingBag className="w-4 h-4 text-orange-600" />
                    </div>
                    <p className="text-xs text-gray-600 mb-1 font-medium">Total Orders</p>
                    <p className="text-lg font-bold text-orange-600">{user.orderCount || 0}</p>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleViewUser(user)}
                    className="w-full justify-center text-purple-600 hover:bg-purple-50 hover:text-purple-700 transition-all border border-purple-200/60 hover:border-purple-300 hover:shadow-md font-medium"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => deleteUser(user._id)}
                    className="w-full justify-center text-red-600 hover:bg-red-50 hover:text-red-700 transition-all border border-red-200/60 hover:border-red-300 hover:shadow-md font-medium"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove User
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center py-24">
          <div className="text-center max-w-md">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-3xl"></div>
              <div className="relative bg-white/80 backdrop-blur-sm w-32 h-32 rounded-full flex items-center justify-center mx-auto shadow-xl border border-gray-200/60">
                <Users className="w-16 h-16 text-gray-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {searchTerm ? 'No matching users' : 'No users yet'}
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {searchTerm 
                ? 'Try adjusting your search criteria to find the users you\'re looking for.' 
                : 'New users will appear here once they register for your platform.'
              }
            </p>
            {searchTerm && (
              <Button
                variant="ghost"
                onClick={() => setSearchTerm('')}
                className="mt-6 text-purple-600 hover:text-purple-700 hover:bg-purple-50"
              >
                Clear search
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  </div>
)}
{/* order tabs */}
{activeTab === 'orders' && (
  <div className="space-y-6 p-6">
    {/* Filters */}
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <div className="flex-1 relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search orders by number or customer name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm bg-white"
        />
      </div>
      
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm bg-white min-w-[180px]"
      >
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="processing">Processing</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>

    {/* Orders Grid - Cards Next to Each Other */}
    {loading ? (
      <div className="text-center py-16">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
        <p className="mt-6 text-gray-600 font-medium text-lg">Loading orders...</p>
      </div>
    ) : filteredOrders.length > 0 ? (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {filteredOrders.map((order) => (
          <div key={order._id} className="bg-white border border-gray-200 rounded-3xl p-6 hover:shadow-2xl hover:scale-[1.02] hover:border-gray-300 transition-all duration-300 group">
            {/* Status Badge at Top */}
            <div className="flex justify-center mb-4">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)} shadow-sm`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>

            {/* Card Header */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200 group-hover:shadow-md transition-shadow mb-3">
                {getStatusIcon(order.status)}
              </div>
              <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                {order.orderNumber}
              </h3>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(order.createdAt)}</span>
              </div>
            </div>

            {/* Price & Payment */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(order.orderSummary.total)}</p>
                  <p className="text-sm text-gray-600 mt-1">{order.paymentMethod.toUpperCase()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Items</p>
                  <p className="text-lg font-bold text-blue-600">{order.items.length}</p>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-100 rounded-2xl p-4 mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">Customer</h4>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 text-sm truncate">{order.customerInfo.name}</p>
                <p className="text-gray-600 text-xs truncate">{order.customerInfo.email}</p>
                <p className="text-gray-600 text-xs">{order.customerInfo.mobile}</p>
              </div>
            </div>
            
            {/* Items Preview */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">Items Preview</h4>
              <div className="space-y-2 max-h-20 overflow-y-auto">
                {order.items.slice(0, 2).map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm bg-gray-50 rounded-lg px-3 py-2">
                    <span className="text-gray-700 truncate flex-1 mr-2">{item.name}</span>
                    <span className="text-gray-500 font-medium flex-shrink-0">×{item.quantity}</span>
                  </div>
                ))}
                {order.items.length > 2 && (
                  <div className="text-center py-2">
                    <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      +{order.items.length - 2} more items
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleViewOrder(order)}
                className="w-full justify-start text-blue-600 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </Button>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleUpdateOrderStatus(order)}
                  className="flex-1 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Update
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => deleteOrder(order._id)}
                  className="flex-1 text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-20">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 rounded-3xl p-12 max-w-md mx-auto">
          <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">No orders found</h3>
          <p className="text-gray-600 leading-relaxed">
            {searchTerm || statusFilter !== 'all'
              ? 'Try adjusting your filters to see more results.'
              : 'No orders have been placed yet.'}
          </p>
        </div>
      </div>
    )}
  </div>
)}
          </div>
        </div>

        {/* Modals */}
        {showUserDetails && selectedUser && (
          <UserDetailsModal user={selectedUser} onClose={() => setShowUserDetails(false)} />
        )}

        {showOrderDetails && selectedOrder && (
          <OrderDetailsModal order={selectedOrder} onClose={() => setShowOrderDetails(false)} />
        )}

        {showStatusModal && (
          <StatusUpdateModal />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;