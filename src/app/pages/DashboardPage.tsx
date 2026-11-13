import { Car, TrendingUp, Heart, DollarSign, Eye, Clock, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function DashboardPage() {
  const stats = [
    { label: 'Total Predictions', value: '12', icon: Car, color: 'from-primary to-accent' },
    { label: 'Saved Cars', value: '8', icon: Heart, color: 'from-accent to-purple-500' },
    { label: 'Active Listings', value: '2', icon: TrendingUp, color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Value', value: '₹45L', icon: DollarSign, color: 'from-green-500 to-emerald-500' },
  ];

  const activityData = [
    { month: 'Jan', predictions: 2 },
    { month: 'Feb', predictions: 3 },
    { month: 'Mar', predictions: 1 },
    { month: 'Apr', predictions: 4 },
    { month: 'May', predictions: 2 },
  ];

  const priceData = [
    { range: '0-5L', count: 3 },
    { range: '5-10L', count: 5 },
    { range: '10-15L', count: 2 },
    { range: '15L+', count: 2 },
  ];

  const recentActivity = [
    {
      type: 'prediction',
      title: 'Price prediction for Swift VXI 2021',
      time: '2 hours ago',
      value: '₹5.85L',
    },
    {
      type: 'saved',
      title: 'Saved Hyundai i20 Sportz',
      time: '5 hours ago',
      value: null,
    },
    {
      type: 'listing',
      title: 'Updated listing for Tata Nexon',
      time: '1 day ago',
      value: '₹9.25L',
    },
    {
      type: 'view',
      title: 'Your listing received 12 views',
      time: '2 days ago',
      value: null,
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your activity overview</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6 hover:border-primary/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6"
          >
            <h2 className="text-xl font-semibold mb-6">Prediction Activity</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(127, 90, 240, 0.1)" />
                <XAxis dataKey="month" stroke="#B3B3B3" />
                <YAxis stroke="#B3B3B3" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid rgba(127, 90, 240, 0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="predictions"
                  stroke="#7F5AF0"
                  strokeWidth={3}
                  dot={{ fill: '#7F5AF0', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6"
          >
            <h2 className="text-xl font-semibold mb-6">Price Range Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(127, 90, 240, 0.1)" />
                <XAxis dataKey="range" stroke="#B3B3B3" />
                <YAxis stroke="#B3B3B3" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid rgba(127, 90, 240, 0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="count" fill="#A78BFA" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2 bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Recent Activity</h2>
              <button className="text-sm text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                    {activity.type === 'prediction' && <Car className="w-5 h-5 text-primary" />}
                    {activity.type === 'saved' && <Heart className="w-5 h-5 text-accent" />}
                    {activity.type === 'listing' && <TrendingUp className="w-5 h-5 text-green-500" />}
                    {activity.type === 'view' && <Eye className="w-5 h-5 text-blue-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium mb-1">{activity.title}</p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {activity.time}
                      </span>
                      {activity.value && (
                        <span className="font-semibold text-primary">{activity.value}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6"
          >
            <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full p-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all text-left">
                <div className="flex items-center gap-3">
                  <Car className="w-5 h-5" />
                  <div>
                    <p className="font-medium">New Prediction</p>
                    <p className="text-xs opacity-90">Get instant price estimate</p>
                  </div>
                </div>
              </button>
              <button className="w-full p-4 rounded-xl border border-border hover:bg-muted transition-all text-left">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Sell Your Car</p>
                    <p className="text-xs text-muted-foreground">List on marketplace</p>
                  </div>
                </div>
              </button>
              <button className="w-full p-4 rounded-xl border border-border hover:bg-muted transition-all text-left">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-accent" />
                  <div>
                    <p className="font-medium">Saved Cars</p>
                    <p className="text-xs text-muted-foreground">View favorites</p>
                  </div>
                </div>
              </button>
              <button className="w-full p-4 rounded-xl border border-border hover:bg-muted transition-all text-left">
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="font-medium">Download Reports</p>
                    <p className="text-xs text-muted-foreground">Export all data</p>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
