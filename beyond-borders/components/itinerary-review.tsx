"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, DollarSign, Plane, Hotel, Car } from "lucide-react"
import { formatINR } from "@/lib/currency"

interface ItineraryReviewProps {
  travelData: any
  flightData: any
  hotelData: any
  cityData: any
  rentalData: any
  onComplete: () => void
}

export default function ItineraryReview({
  travelData,
  flightData,
  hotelData,
  cityData,
  rentalData,
  onComplete,
}: ItineraryReviewProps) {
  const calculateTotalCost = () => {
    let total = 0
    if (flightData?.price) total += flightData.price * 2 // Round trip
    if (hotelData?.pricePerNight) {
      const checkIn = new Date(travelData.checkInDate)
      const checkOut = new Date(travelData.checkOutDate)
      const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
      total += hotelData.pricePerNight * nights
    }
    if (rentalData?.pricePerDay && rentalData.type !== "none") {
      const checkIn = new Date(travelData.checkInDate)
      const checkOut = new Date(travelData.checkOutDate)
      const days = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
      total += rentalData.pricePerDay * days
    }
    return total
  }

  return (
    <div className="space-y-6">
      {/* Trip Summary */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg p-8">
        <h2 className="text-3xl font-bold mb-6">Your Complete Itinerary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-3">
            <MapPin className="w-6 h-6 flex-shrink-0" />
            <div>
              <p className="text-blue-100">Destination</p>
              <p className="text-xl font-semibold">{travelData.destination}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Calendar className="w-6 h-6 flex-shrink-0" />
            <div>
              <p className="text-blue-100">Travel Dates</p>
              <p className="text-xl font-semibold">
                {travelData.departureDate} to {travelData.returnDate}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <DollarSign className="w-6 h-6 flex-shrink-0" />
            <div>
              <p className="text-blue-100">Estimated Total Cost</p>
              <p className="text-3xl font-bold">{formatINR(calculateTotalCost() * 83)}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Plane className="w-6 h-6 flex-shrink-0" />
            <div>
              <p className="text-blue-100">From</p>
              <p className="text-xl font-semibold">{travelData.currentCity}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Flight Details */}
      {flightData && (
        <Card className="bg-white shadow-lg p-6">
          <div className="flex gap-3 mb-4">
            <Plane className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Flight Details</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Airline</p>
              <p className="font-semibold text-gray-900">{flightData.airline || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Flight Number</p>
              <p className="font-semibold text-gray-900">{flightData.flightNumber || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Departure</p>
              <p className="font-semibold text-gray-900">{flightData.departureTime || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Price</p>
              <p className="font-semibold text-blue-600">{formatINR(flightData.price * 83) || "N/A"}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Hotel Details */}
      {hotelData && (
        <Card className="bg-white shadow-lg p-6">
          <div className="flex gap-3 mb-4">
            <Hotel className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Hotel Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Hotel Name</p>
              <p className="font-semibold text-gray-900">{hotelData.name || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Check-in / Check-out</p>
              <p className="font-semibold text-gray-900">
                {travelData.checkInDate} / {travelData.checkOutDate}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Price per Night</p>
              <p className="font-semibold text-blue-600">{formatINR(hotelData.pricePerNight * 83) || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Rating</p>
              <p className="font-semibold text-gray-900">{hotelData.rating || "N/A"}/5</p>
            </div>
          </div>
        </Card>
      )}

      {/* Rental Details */}
      {rentalData && rentalData.type !== "none" && (
        <Card className="bg-white shadow-lg p-6">
          <div className="flex gap-3 mb-4">
            <Car className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Rental Details</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Vehicle</p>
              <p className="font-semibold text-gray-900">{rentalData.name || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Type</p>
              <p className="font-semibold text-gray-900">{rentalData.type || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Price per Day</p>
              <p className="font-semibold text-blue-600">{formatINR(rentalData.pricePerDay * 83) || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Transmission</p>
              <p className="font-semibold text-gray-900">{rentalData.transmission || "N/A"}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={onComplete}
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Confirm & Complete Trip Planning
        </Button>
      </div>
    </div>
  )
}
