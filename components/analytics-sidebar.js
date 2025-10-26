"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Check, Loader2 } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  MONTHLY_BURN_RATE,
  CASH_RUNWAY_MONTHS,
  AVERAGE_BURN_RATE,
  STOCK_DIVIDEND_PERCENTAGE,
  STOCK_DIVIDEND_AMOUNT,
  BURN_RATE_TREND_DATA,
} from "@/lib/constants";
import { useEffect, useState } from "react";

export default function AnalyticsSidebar({
  hasAnalysis,
  hasLoadedAnalysis,
  onAnalysisComplete,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Only load if analysis is needed and hasn't been loaded before
    if (hasAnalysis && !hasLoadedAnalysis) {
      setIsLoading(true);
      // Simulate data preparation
      const timer = setTimeout(() => {
        setIsLoading(false);
        setIsComplete(true);
        onAnalysisComplete(); // Notify parent that analysis is complete
      }, 2000); // 2 seconds delay

      return () => clearTimeout(timer);
    } else if (hasLoadedAnalysis) {
      // If already loaded, show completed state immediately
      setIsComplete(true);
    }
  }, [hasAnalysis, hasLoadedAnalysis, onAnalysisComplete]);
  return (
    <div className="w-120 bg-white border-l border-gray-200 flex flex-col h-full">
      <div className="h-20 flex items-center justify-start px-8 border-b border-gray-200">
        <h2 className="text-sm font-medium text-neutral-600">Analysis</h2>
      </div>

      <div className="flex-1 px-8 py-6 space-y-6 h-full overflow-y-auto no-scrollbar">
        {!hasAnalysis ? (
          // Placeholder state - No analysis
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-2xl text-gray-400">📊</span>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                No Analysis
              </h3>
            </div>
          </div>
        ) : isLoading ? (
          // Loading state with skeleton loaders
          <>
            {/* Chart Skeleton */}
            <Card>
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
              </CardHeader>
              <CardContent>
                <div className="h-48 w-full bg-gray-100 rounded animate-pulse"></div>
                <div className="flex items-center space-x-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-200 rounded-sm animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-12"></div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-200 rounded-sm animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-12"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Metrics Cards Skeleton */}
            <div className="grid grid-cols-2 gap-3">
              {[...Array(4)].map((_, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-20 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse w-24 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-16"></div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Summary Skeleton */}
            <Card>
              <CardContent className="p-4">
                <div className="h-3 bg-gray-200 rounded animate-pulse w-16 mb-2"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-full"></div>
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
                </div>
              </CardContent>
            </Card>

            {/* Status with Loader */}
            <Card>
              <CardContent className="px-3 py-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                  <span className="text-blue-600">
                    Generating analysis report...
                  </span>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          // Analysis content
          <>
            {/* Monthly Burn Rate Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-700">
                  Monthly Burn Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 w-full">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                    minWidth={0}
                    minHeight={0}
                  >
                    <AreaChart data={BURN_RATE_TREND_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#666" }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#666" }}
                        tickFormatter={(value) =>
                          `${(value / 1000).toFixed(0)}k`
                        }
                      />
                      <Tooltip
                        formatter={(value) => [
                          `${new Intl.NumberFormat("US").format(value)} kr`,
                          "Current",
                        ]}
                        labelFormatter={(label) => `Month: ${label}`}
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "6px",
                          fontSize: "12px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#1f2937"
                        fill="#1f2937"
                        fillOpacity={0.1}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center space-x-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-900 rounded-sm"></div>
                    <span className="text-xs text-gray-600">Current</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-sm"></div>
                    <span className="text-xs text-gray-600">Average</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Card>
                <CardContent className="p-4">
                  <div className="text-xs text-gray-600 mt-1">
                    Current Monthly Burn
                  </div>
                  <div className="text-xl font-bold text-gray-900">
                    {new Intl.NumberFormat("US", {
                      minimumFractionDigits: 2,
                    }).format(MONTHLY_BURN_RATE)}{" "}
                    kr
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    -93% vs 13 months
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="text-xs text-gray-600 mt-1">
                    Runway Remaining
                  </div>

                  <div className="text-xl font-bold text-gray-900">
                    {CASH_RUNWAY_MONTHS} months
                  </div>
                  <div className="text-xs text-red-500 mt-1">
                    Below recommended 12+ months
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="text-xs text-gray-600 mt-1">
                    Average Burn Rate
                  </div>
                  <div className="text-xl font-bold text-gray-900">
                    {new Intl.NumberFormat("US", {
                      minimumFractionDigits: 2,
                    }).format(AVERAGE_BURN_RATE)}{" "}
                    kr
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Over last 13 months
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="text-xs text-gray-600 mt-1">
                    Stock Dividend
                  </div>

                  <div className="text-sm font-[450] tracking-tight text-neutral-500"></div>
                  <div className="text-xl font-bold text-gray-900">
                    {STOCK_DIVIDEND_PERCENTAGE}%
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {new Intl.NumberFormat("US", {
                      minimumFractionDigits: 2,
                    }).format(STOCK_DIVIDEND_AMOUNT)}{" "}
                    kr of monthly burn
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Summary */}
            <Card>
              <CardContent className="p-4">
                <div className="text-xs text-gray-600 mt-1">Summary</div>

                <p className="text-sm text-gray-700 leading-relaxed">
                  Your current burn rate of{" "}
                  {new Intl.NumberFormat("US", {
                    minimumFractionDigits: 2,
                  }).format(MONTHLY_BURN_RATE)}{" "}
                  kr per month gives you a runway of {CASH_RUNWAY_MONTHS}{" "}
                  months.
                </p>
              </CardContent>
            </Card>

            {/* Status */}
            <Card>
              <CardContent className="px-3 py-2">
                <div className="flex items-center space-x-2 text-sm">
                  {isComplete ? (
                    <>
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">
                        Burn rate analysis complete
                      </span>
                    </>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
