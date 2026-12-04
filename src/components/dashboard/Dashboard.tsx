'use client'

import { useEffect, useState, useCallback } from 'react'
import { Analytics, DrillKey } from '@/types'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Loader2, RefreshCw, Database, Clock, TrendingUp, BarChart2 } from 'lucide-react'
import { useToast } from '@/components/providers/Providers'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { cn } from '@/lib/utils'
import { drills } from '@/lib/drills'

const COLORS = ['#4F46E5', '#0EA5E9', '#16A34A']
const DRILL_LABELS: Record<DrillKey, string> = {
  'two-columns': 'Two Columns',
  'equal-cards': 'Equal Cards',
  'full-width-item': 'Full Width Item',
}

interface DashboardProps {
  className?: string
}

export function Dashboard({ className }: DashboardProps) {
  const { addToast } = useToast()
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchAnalytics = useCallback(async () => {
    try {
      const response = await fetch('/api/completions')
      if (!response.ok) throw new Error('Failed to fetch analytics')
      const data = await response.json()
      setAnalytics(data)
    } catch (error) {
      addToast('error', 'Failed to load dashboard data')
      console.error(error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [addToast])

  useEffect(() => {
    fetchAnalytics()
  }, [fetchAnalytics])

  const handleRefresh = () => {
    setRefreshing(true)
    fetchAnalytics()
  }

  if (loading) {
    return (
      <Card className={cn('animate-pulse', className)}>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-slate-200 dark:bg-slate-700 rounded-lg" />
            ))}
          </div>
          <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-lg" />
          <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-lg" />
        </CardContent>
      </Card>
    )
  }

  if (!analytics || analytics.totalRecords === 0) {
    return (
      <Card className={cn('text-center py-16', className)}>
        <CardContent>
          <Database className="h-16 w-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">No Data Yet</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
            Complete your first CSS Grid drill to see your progress analytics here.
          </p>
          <Button onClick={handleRefresh} variant="outline" disabled={refreshing}>
            <RefreshCw className={cn('h-4 w-4 mr-2', refreshing && 'animate-spin')} />
            Refresh
          </Button>
        </CardContent>
      </Card>
    )
  }

  const chartData = DRILL_KEYS.map(key => ({
    name: DRILL_LABELS[key],
    completions: analytics.completionsByDrill[key] || 0,
    averageTime: analytics.averageTimeByDrill[key] || 0,
    color: COLORS[DRILL_KEYS.indexOf(key)],
  })).filter(d => d.completions > 0 || d.averageTime > 0)

  const pieData = DRILL_KEYS.map((key, index) => ({
    name: DRILL_LABELS[key],
    value: analytics.completionsByDrill[key] || 0,
    color: COLORS[index],
  })).filter(d => d.value > 0)

  return (
    <Card className={cn('space-y-6', className)}>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-2xl flex items-center gap-2">
            <BarChart2 className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            Progress Dashboard
          </CardTitle>
          <CardDescription>Track your CSS Grid practice progress</CardDescription>
        </div>
        <Button variant="outline" onClick={handleRefresh} disabled={refreshing} size="sm">
          <RefreshCw className={cn('h-4 w-4 mr-2', refreshing && 'animate-spin')} />
          Refresh
        </Button>
      </CardHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          icon={Database}
          label="Saved Records"
          value={analytics.totalRecords}
          description="Total drill completions logged"
          color="primary"
          testId="total-records"
        />
        <MetricCard
          icon={Clock}
          label="Total Practice Time"
          value={`${analytics.recentCompletions.reduce((sum, c) => sum + c.minutes_spent, 0)} min`}
          description="Sum of all minutes spent"
          color="secondary"
        />
        <MetricCard
          icon={TrendingUp}
          label="Drills Practiced"
          value={Object.values(analytics.completionsByDrill).filter(v => v > 0).length}
          description="Out of 3 available drills"
          color="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="outlined" padding="md">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart2 className="h-5 w-5" />
              Completions by Drill
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  type="number"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={100}
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                  formatter={(value: number) => [`${value} completions`, 'Completions']}
                />
                <Bar
                  dataKey="completions"
                  name="Completions"
                  radius={[0, 4, 4, 0]}
                  maxBarSize={40}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
                <Legend />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card variant="outlined" padding="md">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Average Time by Drill
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  type="number"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={100}
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                  formatter={(value: number) => [`${value} min`, 'Average Minutes']}
                />
                <Bar
                  dataKey="averageTime"
                  name="Average Time (min)"
                  radius={[0, 4, 4, 0]}
                  maxBarSize={40}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
                <Legend />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card variant="outlined" padding="md">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <PieChart className="h-5 w-5" />
            Completion Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-1 max-w-md mx-auto">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#f1f5f9',
                    }}
                    formatter={(value: number) => [`${value} completions`, 'Completions']}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full lg:w-64">
              <TableDrillStats analytics={analytics} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card variant="outlined" padding="md">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Completions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                  <th className="pb-3 font-medium">Drill</th>
                  <th className="pb-3 font-medium text-right">Time</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {analytics.recentCompletions.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-8 text-center text-slate-500 dark:text-slate-400">
                      No recent completions
                    </td>
                  </tr>
                ) : (
                  analytics.recentCompletions.map(completion => (
                    <tr key={completion.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0">
                      <td className="py-3 font-medium text-slate-900 dark:text-slate-100">
                        {DRILL_LABELS[completion.drill_key as DrillKey]}
                      </td>
                      <td className="py-3 text-right text-slate-600 dark:text-slate-400 font-mono">
                        {completion.minutes_spent} min
                      </td>
                      <td className="py-3 text-slate-500 dark:text-slate-400">
                        {new Date(completion.created_at).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </Card>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  description,
  color,
  testId,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string | number
  description: string
  color: 'primary' | 'secondary' | 'success'
  testId?: string
}) {
  const colors = {
    primary: 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400',
    secondary: 'bg-secondary-100 text-secondary-600 dark:bg-secondary-900/30 dark:text-secondary-400',
    success: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
  }

  return (
    <Card variant="outlined" padding="md" className="text-center" data-testid={testId}>
      <div className={cn('inline-flex items-center justify-center w-12 h-12 rounded-xl mb-3', colors[color])}>
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-3xl font-bold text-slate-900 dark:text-slate-100" data-testid={`${testId}-value`}>{value}</p>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">{label}</p>
      <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{description}</p>
    </Card>
  )
}

function TableDrillStats({ analytics }: { analytics: Analytics }) {
  return (
    <div className="space-y-3">
      {DRILL_KEYS.map(key => {
        const completions = analytics.completionsByDrill[key] || 0
        const avgTime = analytics.averageTimeByDrill[key] || 0
        return (
          <div
            key={key}
            className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[DRILL_KEYS.indexOf(key)] }}
              />
              <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {DRILL_LABELS[key]}
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {completions} completion{completions !== 1 ? 's' : ''}
              </p>
              {completions > 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Avg: {avgTime} min
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

const DRILL_KEYS: DrillKey[] = ['two-columns', 'equal-cards', 'full-width-item']