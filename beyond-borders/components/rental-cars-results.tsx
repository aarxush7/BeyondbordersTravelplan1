"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { formatINR } from "@/lib/currency"

interface RentalCarsResultsProps {
  travelData: any
  onComplete: (data: any) => void
}

export default function RentalCarsResults({ travelData, onComplete }: RentalCarsResultsProps) {
  const [rentals, setRentals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedRental, setSelectedRental] = useState<any>(null)

  useEffect(() => {
    if (travelData.rentalCarBike !== "none") {
      fetchRentals()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchRentals = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/rentals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: travelData.destination,
          checkInDate: travelData.checkInDate,
          checkOutDate: travelData.checkOutDate,
          type: travelData.rentalCarBike,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to fetch rental options")
      }

      const data = await response.json()
      setRentals(data.rentals || [])

      if (!data.rentals || data.rentals.length === 0) {
        setError("No rental options found for the selected dates.")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch rental options")
      console.error("Rental fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectRental = (rental: any) => {
    setSelectedRental(rental)
  }

  const handleContinue = () => {
    onComplete(selectedRental || { type: "none" })
  }

  if (travelData.rentalCarBike === "none") {
    return (
      <Card className="bg-white shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Rental Options</h2>
        <p className="text-gray-600 mb-6">You selected no rental car or bike</p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <p className="text-gray-700">
            You can explore the destination using public transportation, taxis, or ride-sharing services.
          </p>
        </div>
        <Button onClick={handleContinue} className="w-full bg-blue-600 text-white hover:bg-blue-700">
          Continue to Review
        </Button>
      </Card>
    )
  }

  return (
    <Card className="bg-white shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Rental Options</h2>
      <p className="text-gray-600 mb-6">
        {travelData.rentalCarBike === "car" && "Available rental cars"}
        {travelData.rentalCarBike === "bike" && "Available rental bikes"}
        {travelData.rentalCarBike === "both" && "Available rental cars and bikes"}
      </p>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
          <p className="text-gray-600">Searching for rental options...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">{error}</p>
          <Button onClick={fetchRentals} className="mt-4 bg-red-600 text-white hover:bg-red-700">
            Try Again
          </Button>
        </div>
      )}

      {!loading && !error && rentals.length > 0 && (
        <div className="space-y-4 mb-6">
          {rentals.map((rental, index) => (
            <div
              key={index}
              onClick={() => handleSelectRental(rental)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                selectedRental?.id === rental.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-400"
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-semibold text-gray-900 text-lg">{rental.name || "Vehicle"}</p>
                  <p className="text-sm text-gray-600">{rental.type || "Type"}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{formatINR(rental.pricePerDay * 83) || "N/A"}</p>
                  <p className="text-sm text-gray-600">per day</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                <div>
                  <p className="text-gray-600">Transmission</p>
                  <p className="font-semibold">{rental.transmission || "N/A"}</p>
                </div>
                <div>
                  <p className="text-gray-600">Fuel Type</p>
                  <p className="font-semibold">{rental.fuelType || "N/A"}</p>
                </div>
              </div>
              {rental.features && (
                <div className="flex gap-2 flex-wrap">
                  {rental.features.map((feature: string, i: number) => (
                    <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4">
        <Button onClick={fetchRentals} disabled={loading} className="flex-1 bg-gray-600 text-white hover:bg-gray-700">
          Refresh Results
        </Button>
        <Button onClick={handleContinue} disabled={loading} className="flex-1 bg-blue-600 text-white hover:bg-blue-700">
          Continue to Review
        </Button>
      </div>
    </Card>
  )
}
