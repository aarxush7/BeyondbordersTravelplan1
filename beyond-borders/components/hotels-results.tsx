"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, Star } from "lucide-react"
import { formatINR } from "@/lib/currency"

interface HotelsResultsProps {
  travelData: any
  onComplete: (data: any) => void
}

export default function HotelsResults({ travelData, onComplete }: HotelsResultsProps) {
  const [hotels, setHotels] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedHotel, setSelectedHotel] = useState<any>(null)

  useEffect(() => {
    fetchHotels()
  }, [])

  const fetchHotels = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/hotels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: travelData.destination,
          checkInDate: travelData.checkInDate,
          checkOutDate: travelData.checkOutDate,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to fetch hotels")
      }

      const data = await response.json()
      setHotels(data.hotels || [])

      if (!data.hotels || data.hotels.length === 0) {
        setError("No hotels found for the selected dates. Please try different dates.")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch hotels")
      console.error("Hotel fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectHotel = (hotel: any) => {
    setSelectedHotel(hotel)
  }

  const handleContinue = () => {
    if (selectedHotel) {
      onComplete(selectedHotel)
    }
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  return (
    <Card className="bg-white shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Available Hotels</h2>
      <p className="text-gray-600 mb-6">
        in {travelData.destination} • {travelData.checkInDate} to {travelData.checkOutDate}
      </p>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
          <p className="text-gray-600">Searching for the best hotels...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">{error}</p>
          <Button onClick={fetchHotels} className="mt-4 bg-red-600 text-white hover:bg-red-700">
            Try Again
          </Button>
        </div>
      )}

      {!loading && !error && hotels.length > 0 && (
        <div className="space-y-4 mb-6">
          {hotels.map((hotel, index) => (
            <div
              key={index}
              onClick={() => handleSelectHotel(hotel)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                selectedHotel?.id === hotel.id ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-blue-400"
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-semibold text-gray-900 text-lg">{hotel.name || "Hotel"}</p>
                  <p className="text-sm text-gray-600">{hotel.address || "Location"}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{formatINR(hotel.pricePerNight * 83) || "N/A"}</p>
                  <p className="text-sm text-gray-600">per night</p>
                </div>
              </div>
              <div className="mb-3">
                {renderStars(hotel.rating || 0)}
                <p className="text-sm text-gray-600 mt-1">
                  {hotel.rating || 0}/5 • {hotel.reviews || 0} reviews
                </p>
              </div>
              <p className="text-sm text-gray-700">{hotel.description || "Hotel description"}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4">
        <Button onClick={fetchHotels} disabled={loading} className="flex-1 bg-gray-600 text-white hover:bg-gray-700">
          Refresh Results
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!selectedHotel || loading}
          className="flex-1 bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Continue to City Info
        </Button>
      </div>
    </Card>
  )
}
