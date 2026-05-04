import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, ShoppingCart, Users, TrendingUp, MoreVertical } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { toast } from 'react-hot-toast';

const data = [
  { name: 'Mon', sales: 4000, revenue: 2400 },
  { name: 'Tue', sales: 3000, revenue: 1398 },
  { name: 'Wed', sales: 2000, revenue: 9800 },
  { name: 'Thu', sales: 2780, revenue: 3908 },
  { name: 'Fri', sales: 1890, revenue: 4800 },
  { name: 'Sat', sales: 2390, revenue: 3800 },
  { name: 'Sun', sales: 3490, revenue: 4300 },
];

function StatCard({ title, value, icon: Icon, trend, color, theme, brandColor }: any) {
  return (
    <div className={cn(
      "p-6 border flex items-start justify-between transition-colors duration-300",
      theme === 'dark' ? "bg-[#1a1a1a] border-white/10 text-white" : "bg-white border-[#E4E3E0] text-[#141414]"
    )}>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">{title}</p>
        <h3 className={cn("text-2xl font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{value}</h3>
        {trend && (
          <p className={cn("text-xs mt-2 flex items-center gap-1", trend > 0 ? "text-green-600" : "text-red-600")}>
            <TrendingUp size={12} className={trend < 0 ? "rotate-90" : ""} />
            {Math.abs(trend)}% from last month
          </p>
        )}
      </div>
      <div 
        className={cn("p-3 rounded-lg transition-colors duration-300")}
        style={{ backgroundColor: color === 'brand' ? brandColor : (theme === 'dark' ? '#333' : '#141414') }}
      >
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );
}

export function Dashboard() {
  const orders = useSelector((state: RootState) => state.orders.items);
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);
  
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={cn(
            "text-3xl font-bold tracking-tight uppercase italic serif transition-colors duration-300",
            theme === 'dark' ? "text-white" : "text-[#141414]"
          )}>Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-1 font-mono uppercase tracking-tighter">Precision metrics for your e-commerce operations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={formatCurrency(45231.89)} icon={DollarSign} trend={12.5} color="black" theme={theme} brandColor={brandColor} />
        <StatCard title="Orders" value="+2350" icon={ShoppingCart} trend={8.2} color="brand" theme={theme} brandColor={brandColor} />
        <StatCard title="Total Users" value="+12,234" icon={Users} trend={-3.1} color="black" theme={theme} brandColor={brandColor} />
        <StatCard title="Conversion" value="4.2%" icon={TrendingUp} trend={15.0} color="brand" theme={theme} brandColor={brandColor} />
      </div>

      <div className="space-y-8">
        <div className={cn(
          "p-6 border transition-all duration-300",
          theme === 'dark' ? "bg-[#1a1a1a] border-white/5" : "bg-white border-[#E4E3E0]"
        )}>
          <div className="flex items-center justify-between mb-8">
            <h2 className={cn("text-sm font-bold uppercase tracking-widest", theme === 'dark' ? "text-white" : "text-[#141414]")}>Sales Overview</h2>
            <select className={cn(
              "text-xs px-2 py-1 outline-none transition-colors",
              theme === 'dark' ? "bg-black border-white/10 text-white" : "bg-white border-gray-200"
            )}>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[350px] w-full relative">
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={brandColor} stopOpacity={0.1}/>
                    <stop offset="95%" stopColor={brandColor} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? "#ffffff05" : "#f0f0f0"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: theme === 'dark' ? '#555' : '#666'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: theme === 'dark' ? '#555' : '#666'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: theme === 'dark' ? '#000' : '#141414', border: 'none', borderRadius: '4px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="sales" stroke={brandColor} strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={cn(
          "p-6 border transition-all duration-300",
          theme === 'dark' ? "bg-black border-white/5" : "bg-[#141414] text-white border-[#141414]"
        )}>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-8">Recent Revenue Highlights</h2>
          <div className="h-[350px] w-full relative">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#ffffff60'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#ffffff60'}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '4px', color: '#000' }}
                />
                <Bar dataKey="revenue" fill={brandColor} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={cn(
        "border transition-all duration-300",
        theme === 'dark' ? "bg-[#1a1a1a] border-white/5 text-white" : "bg-white border-[#E4E3E0] text-[#141414]"
      )}>
        <div className={cn("p-6 border-b flex items-center justify-between", theme === 'dark' ? "border-white/10" : "border-[#E4E3E0]")}>
          <h2 className="text-sm font-bold uppercase tracking-widest">Recent Orders</h2>
          <button 
            className="text-xs font-bold hover:underline underline-offset-4 uppercase italic serif"
            style={{ color: brandColor }}
          >View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className={cn(
                "border-b transition-colors",
                theme === 'dark' ? "bg-black/40 border-white/10" : "bg-gray-50 border-[#E4E3E0]"
              )}>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", theme === 'dark' ? "divide-white/5" : "divide-[#E4E3E0]")}>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className={cn(
                  "transition-colors group cursor-pointer",
                  theme === 'dark' ? "hover:bg-white/5" : "hover:bg-gray-50"
                )}>
                  <td className={cn("px-6 py-4 text-sm font-mono font-medium", theme === 'dark' ? "text-white" : "text-[#141414]")}>{order.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{order.customerName}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 text-[10px] font-bold uppercase rounded",
                      order.status === 'delivered' ? "bg-green-100 text-green-700" :
                      order.status === 'processing' ? "bg-blue-100 text-blue-700" :
                      "bg-yellow-100 text-yellow-700"
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className={cn("px-6 py-4 text-sm font-bold", theme === 'dark' ? "text-white" : "text-[#141414]")}>{formatCurrency(order.total)}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-[#141414] dark:hover:text-white">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
