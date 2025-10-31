"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { formatINR } from "@/lib/currency"

interface FlightsResultsProps {
  travelData: any
  onComplete: (data: any) => void
}

export default function FlightsResults({ travelData, onComplete }: FlightsResultsProps) {
  const [flights, setFlights] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedFlight, setSelectedFlight] = useState<any>(null)

  useEffect(() => {
    fetchFlights()
  }, [])

  const fetchFlights = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/flights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: travelData.currentCity,
          destination: travelData.destination,
          departureDate: travelData.departureDate,
          returnDate: travelData.returnDate,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to fetch flights")
      }

      const data = await response.json()
      setFlights(data.flights || [])

      if (!data.flights || data.flights.length === 0) {
        setError("No flights found. Please try different dates or cities.")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch flights")
      console.error("Flight fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectFlight = (flight: any) => {
    setSelectedFlight(flight)
  }

  const handleContinue = () => {
    if (selectedFlight) {
      onComplete(selectedFlight)
    }
  }

  return (
    <Card className="bg-white shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Available Flights</h2>
      <p className="text-gray-600 mb-6">
        From {travelData.currentCity} to {travelData.destination}
      </p>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
          <p className="text-gray-600">Searching for the best flights...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">{error}</p>
          <Button onClick={fetchFlights} className="mt-4 bg-red-600 text-white hover:bg-red-700">
            Try Again
          </Button>
        </div>
      )}

      {!loading && !error && flights.length > 0 && (
        <div className="space-y-4 mb-6">
          {flights.map((flight, index) => (
            <div
              key={index}
              onClick={() => handleSelectFlight(flight)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                selectedFlight?.id === flight.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-400"
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-900">{flight.airline || "Airline"}</p>
                  <p className="text-sm text-gray-600">{flight.flightNumber || "Flight"}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{formatINR(flight.price * 83) || "N/A"}</p>
                  <p className="text-sm text-gray-600">per person</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                <div>
                  <p className="text-gray-600 text-xs">From</p>
                  <p className="font-semibold">{flight.departureAirport || "N/A"}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 text-xs">To</p>
                  <p className="font-semibold">{flight.arrivalAirport || "N/A"}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Departure</p>
                  <p className="font-semibold">{flight.departureTime || "N/A"}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-600">Duration</p>
                  <p className="font-semibold">{flight.duration || "N/A"}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600">Arrival</p>
                  <p className="font-semibold">{flight.arrivalTime || "N/A"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4">
        <Button onClick={fetchFlights} disabled={loading} className="flex-1 bg-gray-600 text-white hover:bg-gray-700">
          Refresh Results
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!selectedFlight || loading}
          className="flex-1 bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Continue to Hotels
        </Button>
      </div>
    </Card>
  )
}
