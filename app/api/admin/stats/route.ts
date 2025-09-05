
// File: /app/api/admin/stats/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import Order from '@/models/Order';

// GET - Fetch dashboard statistics
export async function GET(request: NextRequest) {
  console.log(request);
  
  try {
    await connectToDatabase();
    
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

    // Get basic counts
    const [
      totalUsers,
      totalOrders,
      pendingOrders,
      newUsersToday,
      ordersToday,
      totalRevenue
    ] = await Promise.all([
      Users.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({ status: 'pending' }),
      Users.countDocuments({
        createdAt: { $gte: startOfDay, $lt: endOfDay }
      }),
      Order.countDocuments({
        createdAt: { $gte: startOfDay, $lt: endOfDay }
      }),
      Order.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $group: { _id: null, total: { $sum: '$orderSummary.total' } } }
      ])
    ]);

    // Get monthly stats for chart data
    const monthlyStats = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(today.getFullYear(), today.getMonth() - 11, 1)
          }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          orders: { $sum: 1 },
          revenue: { $sum: '$orderSummary.total' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Get status distribution
    const statusDistribution = await Order.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const stats = {
      totalUsers,
      totalOrders,
      pendingOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      newUsersToday,
      ordersToday,
      monthlyStats,
      statusDistribution
    };

    return NextResponse.json({ stats });

  } catch (error) {
    console.error('Fetch stats error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}