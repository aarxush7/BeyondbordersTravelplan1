import { type NextRequest, NextResponse } from "next/server"
import { searchHotelsWithSerpAPI } from "@/lib/amadeus-client"

export async function POST(request: NextRequest) {
  try {
    const { destination, checkInDate, checkOutDate } = await request.json()

    // Validate inputs
    if (!destination || !checkInDate || !checkOutDate) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    console.log("[v0] Searching hotels:", { destination, checkInDate, checkOutDate })

    const hotelData = await searchHotelsWithSerpAPI(destination, checkInDate, checkOutDate)

    console.log("[v0] Found hotels:", hotelData.data?.length || 0)
    return NextResponse.json({ hotels: hotelData.data || [] })
  } catch (error) {
    console.error("[v0] Hotel API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch hotels" },
      { status: 500 },
    )
  }
}
