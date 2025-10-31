"use client"

'use client'

import { useState } from 'react'
import TravelForm from "@/components/travel-form"
import FlightsResults from "@/components/flights-results"
import HotelsResults from "@/components/hotels-results"
import CityInfo from "@/components/city-info"
import RentalCarsResults from "@/components/rental-cars-results"
import ItineraryReview from "@/components/itinerary-review"

interface TravelData {
  destination: string;
  [key: string]: any;
}

interface FlightData {
  [key: string]: any;
}

interface HotelData {
  [key: string]: any;
}

interface CityData {
  [key: string]: any;
}

interface RentalData {
  [key: string]: any;
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0)
  const [travelData, setTravelData] = useState<TravelData | null>(null)
  const [flightData, setFlightData] = useState<FlightData | null>(null)
  const [hotelData, setHotelData] = useState<HotelData | null>(null)
  const [cityData, setCityData] = useState<CityData | null>(null)
  const [rentalData, setRentalData] = useState<RentalData | null>(null)

  const handleFormSubmit = (data: TravelData) => {
    setTravelData(data)
    setCurrentStep(1)
  }

  const handleFlightsComplete = (data: FlightData) => {
    setFlightData(data)
    setCurrentStep(2)
  }

  const handleHotelsComplete = (data: HotelData) => {
    setHotelData(data)
    setCurrentStep(3)
  }

  const handleCityInfoComplete = (data: CityData) => {
    setCityData(data)
    setCurrentStep(4)
  }

  const handleRentalComplete = (data: RentalData) => {
    setRentalData(data)
    setCurrentStep(5)
  }

  const handleReviewComplete = () => {
    setCurrentStep(6)
  }

  const resetJourney = () => {
    setCurrentStep(0)
    setTravelData(null)
    setFlightData(null)
    setHotelData(null)
    setCityData(null)
    setRentalData(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Beyond Borders</h1>
          <p className="text-xl text-gray-600">Your Personal Travel Advisor</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8 flex justify-center gap-2">
          {[0, 1, 2, 3, 4, 5, 6].map((step) => (
            <div
              key={step}
              className={`h-3 w-3 rounded-full transition-all ${step <= currentStep ? "bg-blue-600" : "bg-gray-300"}`}
            />
          ))}
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          {currentStep === 0 && <TravelForm onSubmit={handleFormSubmit} />}
          {currentStep === 1 && travelData && (
            <FlightsResults travelData={travelData} onComplete={handleFlightsComplete} />
          )}
          {currentStep === 2 && travelData && (
            <HotelsResults travelData={travelData} onComplete={handleHotelsComplete} />
          )}
          {currentStep === 3 && travelData && (
            <CityInfo destination={travelData.destination} onComplete={handleCityInfoComplete} />
          )}
          {currentStep === 4 && travelData && (
            <RentalCarsResults travelData={travelData} onComplete={handleRentalComplete} />
          )}
          {currentStep === 5 && travelData && (
            <ItineraryReview
              travelData={travelData}
              flightData={flightData}
              hotelData={hotelData}
              cityData={cityData}
              rentalData={rentalData}
              onComplete={handleReviewComplete}
            />
          )}
          {currentStep === 6 && (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="text-6xl mb-4">✓</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Trip Planned Successfully!</h2>
              <p className="text-gray-600 mb-8">
                Your complete travel itinerary has been prepared. Check your email for the full details.
              </p>
              <button
                onClick={resetJourney}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Plan Another Trip
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
