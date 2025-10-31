"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, MapPin } from "lucide-react"

interface CityInfoProps {
  destination: string
  onComplete: (data: any) => void
}

export default function CityInfo({ destination, onComplete }: CityInfoProps) {
  const [cityInfo, setCityInfo] = useState<any>(null)
  const [attractions, setAttractions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchCityInfo()
  }, [])

  const fetchCityInfo = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/city-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination }),
      })

      if (!response.ok) {
        throw new Error("Failed to fetch city information")
      }

      const data = await response.json()
      setCityInfo(data.cityInfo)
      setAttractions(data.attractions || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch city information")
      console.error("City info fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleContinue = () => {
    onComplete({ cityInfo, attractions })
  }

  return (
    <Card className="bg-white shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">About {destination}</h2>
      <p className="text-gray-600 mb-6">Discover what makes this destination special</p>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
          <p className="text-gray-600">Loading destination information...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">{error}</p>
          <Button onClick={fetchCityInfo} className="mt-4 bg-red-600 text-white hover:bg-red-700">
            Try Again
          </Button>
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-8">
          {/* City Overview */}
          {cityInfo && (
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Overview</h3>
              <p className="text-gray-700 leading-relaxed">{cityInfo.description}</p>
              {cityInfo.bestTimeToVisit && (
                <p className="text-gray-700 mt-3">
                  <span className="font-semibold">Best Time to Visit:</span> {cityInfo.bestTimeToVisit}
                </p>
              )}
              {cityInfo.currency && (
                <p className="text-gray-700 mt-2">
                  <span className="font-semibold">Currency:</span> {cityInfo.currency}
                </p>
              )}
            </div>
          )}

          {/* Top Attractions */}
          {attractions.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Tourist Attractions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {attractions.map((attraction, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex gap-3 mb-2">
                      <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <h4 className="font-semibold text-gray-900">{attraction.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{attraction.description}</p>
                    {attraction.visitingHours && (
                      <p className="text-xs text-gray-500 mt-2">Hours: {attraction.visitingHours}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Local Tips */}
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Local Tips & Insights</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Use public transportation for cost-effective travel around the city</li>
              <li>• Learn a few basic phrases in the local language</li>
              <li>• Visit local markets for authentic food and souvenirs</li>
              <li>• Check local events and festivals during your visit</li>
              <li>• Respect local customs and dress codes at religious sites</li>
            </ul>
          </div>
        </div>
      )}

      <div className="flex gap-4 mt-8">
        <Button onClick={fetchCityInfo} disabled={loading} className="flex-1 bg-gray-600 text-white hover:bg-gray-700">
          Refresh Information
        </Button>
        <Button onClick={handleContinue} disabled={loading} className="flex-1 bg-blue-600 text-white hover:bg-blue-700">
          Continue to Rentals
        </Button>
      </div>
    </Card>
  )
}
