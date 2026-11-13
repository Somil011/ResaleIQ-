import { Link } from 'react-router-dom';
import { TrendingDown, TrendingUp, Download, Share2, AlertCircle, CheckCircle, IndianRupee } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PredictionResultPage() {
  const predictedPrice = 675000;
  const marketPrice = 720000;
  const confidenceScore = 94;
  const originalPrice = 1200000;

  const depreciation = [
    { year: '2020', value: 1200 },
    { year: '2021', value: 1050 },
    { year: '2022', value: 900 },
    { year: '2023', value: 780 },
    { year: '2024', value: 700 },
    { year: '2025', value: 675 },
  ];

  const comparison = [
    { range: 'Low', value: 620 },
    { range: 'Predicted', value: 675 },
    { range: 'Market Avg', value: 720 },
    { range: 'High', value: 780 },
  ];

  const insights = [
    { type: 'positive', text: 'Good maintenance history detected' },
    { type: 'positive', text: 'Below average kilometers for the year' },
    { type: 'warning', text: 'Minor damages detected may affect price' },
    { type: 'info', text: 'Market demand is high in your location' },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <CheckCircle className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Analysis Complete</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Car Valuation</h1>
          <p className="text-muted-foreground text-lg">
            Based on AI analysis and market data
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-primary/20 via-card/50 to-accent/20 backdrop-blur-xl rounded-3xl border border-primary/30 p-8 md:p-12 shadow-2xl mb-8"
        >
          <div className="text-center">
            <p className="text-muted-foreground mb-2">Predicted Resale Value</p>
            <div className="flex items-center justify-center gap-2 mb-4">
              <IndianRupee className="w-12 h-12 text-primary" />
              <h2 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                {(predictedPrice / 1000).toFixed(0)}K
              </h2>
            </div>
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">AI Confidence:</span>
                <span className="font-semibold text-primary">{confidenceScore}%</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingDown className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">
                  {((1 - predictedPrice / originalPrice) * 100).toFixed(0)}% depreciation
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Report
              </button>
              <button className="px-6 py-3 rounded-lg border border-primary/50 hover:bg-primary/10 transition-all flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share Results
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6 shadow-xl"
          >
            <h3 className="text-xl font-semibold mb-6">Depreciation Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={depreciation}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(127, 90, 240, 0.1)" />
                <XAxis dataKey="year" stroke="#B3B3B3" />
                <YAxis stroke="#B3B3B3" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid rgba(127, 90, 240, 0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Line type="monotone" dataKey="value" stroke="#7F5AF0" strokeWidth={3} dot={{ fill: '#7F5AF0' }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6 shadow-xl"
          >
            <h3 className="text-xl font-semibold mb-6">Market Comparison</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={comparison}>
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
                <Bar dataKey="value" fill="#7F5AF0" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-8 shadow-xl mb-8"
        >
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-accent" />
            AI Insights & Recommendations
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {insights.map((insight, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  insight.type === 'positive'
                    ? 'bg-green-500/10 border-green-500/30'
                    : insight.type === 'warning'
                    ? 'bg-yellow-500/10 border-yellow-500/30'
                    : 'bg-blue-500/10 border-blue-500/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  {insight.type === 'positive' ? (
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  ) : insight.type === 'warning' ? (
                    <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-blue-500 mt-0.5" />
                  )}
                  <p className="text-sm">{insight.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/30 p-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Sell?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            List your car on our marketplace and connect with verified buyers, or explore similar cars in your budget
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/predict"
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              Predict & List Another Car
            </Link>
            <Link
              to="/marketplace"
              className="px-8 py-3 rounded-lg border border-border hover:bg-muted transition-all"
            >
              Browse Marketplace
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
