"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface TravelFormProps {
  onSubmit: (data: any) => void
}

export default function TravelForm({ onSubmit }: TravelFormProps) {
  const [formData, setFormData] = useState({
    destination: "",
    currentCity: "",
    departureDate: "",
    returnDate: "",
    checkInDate: "",
    checkOutDate: "",
    rentalCarBike: "none",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.destination.trim()) newErrors.destination = "Destination is required"
    if (!formData.currentCity.trim()) newErrors.currentCity = "Current city is required"
    if (!formData.departureDate) newErrors.departureDate = "Departure date is required"
    if (!formData.returnDate) newErrors.returnDate = "Return date is required"
    if (!formData.checkInDate) newErrors.checkInDate = "Check-in date is required"
    if (!formData.checkOutDate) newErrors.checkOutDate = "Check-out date is required"

    // Date validations
    const departure = new Date(formData.departureDate)
    const returnDate = new Date(formData.returnDate)
    const checkIn = new Date(formData.checkInDate)
    const checkOut = new Date(formData.checkOutDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (departure < today) newErrors.departureDate = "Departure date must be in the future"
    if (returnDate <= departure) newErrors.returnDate = "Return date must be after departure date"
    if (checkIn < departure) newErrors.checkInDate = "Check-in must be on or after departure date"
    if (checkOut <= checkIn) newErrors.checkOutDate = "Check-out must be after check-in date"
    if (checkOut > returnDate) newErrors.checkOutDate = "Check-out must be before or on return date"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <Card className="bg-white shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Plan Your Journey</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Destination */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Travel Destination *</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="e.g., Paris, Tokyo, New York"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.destination ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.destination && <p className="text-red-500 text-sm mt-1">{errors.destination}</p>}
          </div>

          {/* Current City */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Current City *</label>
            <input
              type="text"
              name="currentCity"
              value={formData.currentCity}
              onChange={handleChange}
              placeholder="e.g., New York, London"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.currentCity ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.currentCity && <p className="text-red-500 text-sm mt-1">{errors.currentCity}</p>}
          </div>

          {/* Departure Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Departure Date *</label>
            <input
              type="date"
              name="departureDate"
              value={formData.departureDate}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.departureDate ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.departureDate && <p className="text-red-500 text-sm mt-1">{errors.departureDate}</p>}
          </div>

          {/* Return Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Return Date *</label>
            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.returnDate ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.returnDate && <p className="text-red-500 text-sm mt-1">{errors.returnDate}</p>}
          </div>

          {/* Check-in Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Hotel Check-in Date *</label>
            <input
              type="date"
              name="checkInDate"
              value={formData.checkInDate}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.checkInDate ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.checkInDate && <p className="text-red-500 text-sm mt-1">{errors.checkInDate}</p>}
          </div>

          {/* Check-out Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Hotel Check-out Date *</label>
            <input
              type="date"
              name="checkOutDate"
              value={formData.checkOutDate}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.checkOutDate ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.checkOutDate && <p className="text-red-500 text-sm mt-1">{errors.checkOutDate}</p>}
          </div>

          {/* Rental Car/Bike */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Rental Car/Bike Preference</label>
            <select
              name="rentalCarBike"
              value={formData.rentalCarBike}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="none">No rental needed</option>
              <option value="car">Rental Car</option>
              <option value="bike">Rental Bike</option>
              <option value="both">Both Car and Bike</option>
            </select>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Find Flights & Hotels
        </Button>
      </form>
    </Card>
  )
}
