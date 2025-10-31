import { type NextRequest, NextResponse } from "next/server"
import { searchFlightsWithSerpAPI } from "@/lib/amadeus-client"

export async function POST(request: NextRequest) {
  try {
    const { origin, destination, departureDate, returnDate } = await request.json()

    // Validate inputs
    if (!origin || !destination || !departureDate || !returnDate) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    console.log("[v0] Searching flights:", { origin, destination, departureDate, returnDate })

    const flightData = await searchFlightsWithSerpAPI(origin, destination, departureDate, returnDate)
    const flights = flightData.data || []

    console.log("[v0] Found flights:", flights.length)
    return NextResponse.json({ flights })
  } catch (error) {
    console.error("[v0] Flight API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch flights" },
      { status: 500 },
    )
  }
}
