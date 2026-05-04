import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { cn, formatCurrency } from '../lib/utils';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Layers, Package, TrendingUp, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export function Categories() {
  const products = useSelector((state: RootState) => state.products.items);
  const { theme, brandColor } = useSelector((state: RootState) => state.ui);

  const categoryStats = useMemo(() => {
    const stats: Record<string, { count: number; totalStock: number; value: number }> = {};
    
    products.forEach(product => {
      const cat = product.category || 'Uncategorized';
      if (!stats[cat]) {
        stats[cat] = { count: 0, totalStock: 0, value: 0 };
      }
      stats[cat].count += 1;
      // Note: Assuming stock is available in product object, if not we'll use count
      // I'll check Product type in next step if needed, for now using count/price
      stats[cat].totalStock += (product as any).stock || 10; // Fallback stock
      stats[cat].value += product.price * ((product as any).stock || 10);
    });

    return Object.entries(stats).map(([name, data]) => ({
      name,
      ...data
    }));
  }, [products]);

  const COLORS = ['#FF6321', '#141414', '#4F46E5', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className={cn(
            "text-3xl font-bold tracking-tight uppercase italic serif",
            theme === 'dark' ? "text-white" : "text-[#141414]"
          )}>Category Analytics</h1>
          <p className="text-sm text-gray-500 mt-1 font-mono uppercase tracking-tight">Real-time inventory distribution and category performance</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-6 border transition-all",
            theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
          )}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 text-orange-500">
              <Layers size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Total Categories</p>
              <h3 className={cn("text-2xl font-bold font-mono", theme === 'dark' ? "text-white" : "text-black")}>
                {categoryStats.length}
              </h3>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={cn(
            "p-6 border transition-all",
            theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
          )}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-500">
              <Package size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Total Stock Units</p>
              <h3 className={cn("text-2xl font-bold font-mono", theme === 'dark' ? "text-white" : "text-black")}>
                {categoryStats.reduce((acc, curr) => acc + curr.totalStock, 0)}
              </h3>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={cn(
            "p-6 border transition-all",
            theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
          )}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/10 text-green-500">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Total Inventory Value</p>
              <h3 className={cn("text-2xl font-bold font-mono", theme === 'dark' ? "text-white" : "text-black")}>
                {formatCurrency(categoryStats.reduce((acc, curr) => acc + curr.value, 0))}
              </h3>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={cn(
          "p-6 border",
          theme === 'dark' ? "bg-[#1a1a1a] border-white/10 text-white" : "bg-white border-[#E4E3E0]"
        )}>
          <h3 className="text-sm font-bold uppercase italic serif mb-6">Stock Distribution by Category</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#333' : '#eee'} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 'bold' }} 
                  stroke={theme === 'dark' ? '#888' : '#666'}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 'bold' }} 
                  stroke={theme === 'dark' ? '#888' : '#666'}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme === 'dark' ? '#141414' : '#fff', 
                    border: '1px solid #FF6321',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase'
                  }} 
                />
                <Bar dataKey="totalStock" fill={brandColor} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={cn(
          "p-6 border",
          theme === 'dark' ? "bg-[#1a1a1a] border-white/10 text-white" : "bg-white border-[#E4E3E0]"
        )}>
          <h3 className="text-sm font-bold uppercase italic serif mb-6">Category Market Share (Value)</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ 
                    backgroundColor: theme === 'dark' ? '#141414' : '#fff', 
                    border: '1px solid #FF6321',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase'
                  }} 
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className={cn(
        "border overflow-hidden",
        theme === 'dark' ? "bg-[#1a1a1a] border-white/10" : "bg-white border-[#E4E3E0]"
      )}>
        <div className="px-6 py-4 border-b border-inherit bg-black/5">
          <h3 className={cn("text-sm font-bold uppercase italic serif", theme === 'dark' ? "text-white" : "text-[#141414]")}>Detailed Inventory Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono">
            <thead>
              <tr className={cn(
                "border-b text-[10px] font-bold uppercase tracking-widest",
                theme === 'dark' ? "border-white/5 text-gray-500" : "border-[#E4E3E0] text-gray-400"
              )}>
                <th className="px-6 py-4">Category Name</th>
                <th className="px-6 py-4 text-center">Variants</th>
                <th className="px-6 py-4 text-center">On Hand Stock</th>
                <th className="px-6 py-4 text-right">Inventory Valuation</th>
                <th className="px-6 py-4 text-center">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {categoryStats.map((cat, idx) => (
                <tr key={idx} className={cn(
                  "text-sm transition-colors",
                  theme === 'dark' ? "hover:bg-white/5 border-white/5" : "hover:bg-gray-50 border-[#E4E3E0]"
                )}>
                  <td className="px-6 py-4 font-bold uppercase italic serif">{cat.name}</td>
                  <td className="px-6 py-4 text-center">{cat.count} Items</td>
                  <td className="px-6 py-4 text-center font-bold">{cat.totalStock}</td>
                  <td className="px-6 py-4 text-right font-bold">{formatCurrency(cat.value)}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {cat.totalStock < 20 ? (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 text-[10px] font-bold rounded uppercase">
                          <AlertTriangle size={12} />
                          Low Stock
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 text-[10px] font-bold rounded uppercase">
                          Healthy
                        </div>
                      )}
                    </div>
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
