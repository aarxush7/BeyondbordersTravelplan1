import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { destination, checkInDate, checkOutDate, type } = await request.json()

    if (!destination || !checkInDate || !checkOutDate || !type) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    // Mock rental data - in production, you'd integrate with a real rental API
    const rentalOptions = {
      car: [
        {
          id: "car-1",
          name: "Economy Car",
          type: "car",
          pricePerDay: 35,
          transmission: "Automatic",
          fuelType: "Petrol",
          features: ["Air Conditioning", "Power Steering", "USB Port"],
        },
        {
          id: "car-2",
          name: "Compact SUV",
          type: "car",
          pricePerDay: 55,
          transmission: "Automatic",
          fuelType: "Diesel",
          features: ["Air Conditioning", "Backup Camera", "Bluetooth", "Cruise Control"],
        },
        {
          id: "car-3",
          name: "Premium Sedan",
          type: "car",
          pricePerDay: 75,
          transmission: "Automatic",
          fuelType: "Petrol",
          features: ["Leather Seats", "Sunroof", "Navigation System", "Premium Sound"],
        },
      ],
      bike: [
        {
          id: "bike-1",
          name: "City Bike",
          type: "bike",
          pricePerDay: 15,
          transmission: "Manual",
          fuelType: "N/A",
          features: ["Comfortable Seat", "Basket", "Lock Included"],
        },
        {
          id: "bike-2",
          name: "Mountain Bike",
          type: "bike",
          pricePerDay: 25,
          transmission: "Manual",
          fuelType: "N/A",
          features: ["Suspension", "All-Terrain Tires", "Helmet Included"],
        },
      ],
      both: [
        {
          id: "car-1",
          name: "Economy Car",
          type: "car",
          pricePerDay: 35,
          transmission: "Automatic",
          fuelType: "Petrol",
          features: ["Air Conditioning", "Power Steering", "USB Port"],
        },
        {
          id: "bike-1",
          name: "City Bike",
          type: "bike",
          pricePerDay: 15,
          transmission: "Manual",
          fuelType: "N/A",
          features: ["Comfortable Seat", "Basket", "Lock Included"],
        },
      ],
    }

    const rentals = rentalOptions[type as keyof typeof rentalOptions] || []

    return NextResponse.json({ rentals })
  } catch (error) {
    console.error("Rental API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch rental options" },
      { status: 500 },
    )
  }
}
