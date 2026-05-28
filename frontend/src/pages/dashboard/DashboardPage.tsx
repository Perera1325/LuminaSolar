import React from 'react';
import { useGetDashboardStatsQuery } from '../../services/api';
import { motion } from 'framer-motion';
import { Battery, Zap, DollarSign, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockChartData = [
  { name: 'Mon', energy: 4000 },
  { name: 'Tue', energy: 3000 },
  { name: 'Wed', energy: 2000 },
  { name: 'Thu', energy: 2780 },
  { name: 'Fri', energy: 1890 },
  { name: 'Sat', energy: 2390 },
  { name: 'Sun', energy: 3490 },
];

const StatCard = ({ title, value, icon: Icon, color, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass-card p-6 flex items-start justify-between"
  >
    <div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
    <div className={`p-3 rounded-xl ${color}`}>
      <Icon className="h-6 w-6 text-white" />
    </div>
  </motion.div>
);

const DashboardPage = () => {
  const { data, isLoading } = useGetDashboardStatsQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Overview</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Monitor your solar assets and analytics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Generation"
          value={`${data?.totalEnergyGenerated || 0} kWh`}
          icon={Zap}
          color="bg-amber-500 shadow-amber-500/20"
          delay={0.1}
        />
        <StatCard
          title="Active Units"
          value={data?.unitsCount || 0}
          icon={Battery}
          color="bg-brand-500 shadow-brand-500/20"
          delay={0.2}
        />
        <StatCard
          title="Pending Due"
          value={`$${((data?.pendingAmountDue || 0) / 100).toFixed(2)}`}
          icon={DollarSign}
          color="bg-emerald-500 shadow-emerald-500/20"
          delay={0.3}
        />
        <StatCard
          title="System Health"
          value="Good"
          icon={AlertCircle}
          color="bg-blue-500 shadow-blue-500/20"
          delay={0.4}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="glass-card p-6"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Generation Trends</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#0d9488', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="energy" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorEnergy)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardPage;
