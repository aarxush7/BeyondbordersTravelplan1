import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { destination } = await request.json()

    if (!destination) {
      return NextResponse.json({ error: "Destination is required" }, { status: 400 })
    }

    // Fetch city information from Wikipedia API
    const wikiResponse = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(destination)}`,
    )

    const cityInfo = {
      description: `${destination} is a wonderful travel destination with rich culture and history.`,
      bestTimeToVisit: "Spring and Fall",
      currency: "Local Currency",
    }

    if (wikiResponse.ok) {
      const wikiData = await wikiResponse.json()
      cityInfo.description = wikiData.extract || cityInfo.description
    }

    // Mock attractions data - in production, you'd fetch from a real API
    const attractions = [
      {
        name: "Historic City Center",
        description: "Explore the heart of the city with historic architecture and local culture.",
        visitingHours: "9:00 AM - 6:00 PM",
      },
      {
        name: "Local Market",
        description: "Experience authentic local food, crafts, and souvenirs at the bustling market.",
        visitingHours: "8:00 AM - 8:00 PM",
      },
      {
        name: "Museum of Art",
        description: "Discover world-class art collections and cultural exhibitions.",
        visitingHours: "10:00 AM - 5:00 PM",
      },
      {
        name: "Scenic Viewpoint",
        description: "Enjoy panoramic views of the city and surrounding landscapes.",
        visitingHours: "Open 24/7",
      },
      {
        name: "Local Cuisine Restaurant",
        description: "Taste authentic local dishes prepared by renowned chefs.",
        visitingHours: "11:00 AM - 11:00 PM",
      },
      {
        name: "Nature Park",
        description: "Relax in beautiful natural surroundings with hiking trails and picnic areas.",
        visitingHours: "6:00 AM - 8:00 PM",
      },
    ]

    return NextResponse.json({ cityInfo, attractions })
  } catch (error) {
    console.error("City info API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch city information" },
      { status: 500 },
    )
  }
}
