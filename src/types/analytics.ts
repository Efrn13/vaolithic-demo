export interface KPIMetric {
  id: string
  name: string
  value: number
  previousValue: number
  change: number
  changeDirection: 'up' | 'down' | 'stable'
  unit: string
  category: 'Financial' | 'Clinical' | 'Operational' | 'Satisfaction'
  target?: number
  history: { date: string; value: number }[]
}

export interface BenchmarkData {
  category: string
  metric: string
  communityValue: number
  portfolioAverage: number
  regionalAverage: number
  nationalAverage: number
  percentileRank: number
  unit: string
}

export interface AIQueryResult {
  id: string
  query: string
  answer: string
  chartType?: 'bar' | 'line' | 'pie' | 'table' | 'none'
  chartData?: Record<string, unknown>[]
  chartConfig?: Record<string, unknown>
  relatedQueries: string[]
}
