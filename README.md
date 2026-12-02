# Showing Day Planner

A weather-based planning tool for real estate agents in the Greater Toronto Area. It helps agents choose suitable days and times for property showings using live weather forecasts.

## Features

- City selection: Brampton, Mississauga, Toronto, Vaughan, Oakville and Milton.
- Weather forecasts using the Open-Meteo API.
- Ranked showing recommendations with weather scores and explanations.
- Save property showings using Supabase.
- Display weather forecasts for upcoming saved showings.
- Weather warnings for rain, strong wind and thunderstorms.
- Supabase weather caching to reduce unnecessary API requests.
- Responsive dashboard for desktop and mobile screens.

## Technologies Used

- Next.js 16
- TypeScript
- Tailwind CSS
- Supabase
- Open-Meteo Forecast API
- Vitest

## Getting Started

### 1. Install dependencies

```bash
npm install
```


### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Use your own Supabase project values. Do not commit `.env.local` to GitHub.


### 3. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Running Tests

Run the automated recommendation tests using:

```bash
npm test
```

The tests are located in:

`tests/recommendations.test.ts`

They check the recommendation engine, including how suitable weather conditions are ranked.

## Showing Recommendation Logic

The recommendation engine is located in:

`src/lib/recommendations.ts`

The application evaluates four daytime showing slots:

- 10 AM – 12 PM
- 12 PM – 2 PM
- 2 PM – 4 PM
- 4 PM – 6 PM

Each slot uses two hourly weather records. Temperature, rain probability and wind speed are averaged. The worse hourly weather condition is used for the condition score.

The overall recommendation score uses these weights:

| Weather factor | Weight |
|---|---:|
| Rain probability | 40% |
| Temperature | 30% |
| Wind speed | 20% |
| Weather condition | 10% |

Recommendations are sorted from highest to lowest score.

Ratings:
- Excellent: 85 or above
- Good: 70–84
- Fair: 50–69
- Poor: Below 50

Each recommendation also includes a plain-English explanation to help agents understand the weather conditions.

## Weather Caching

Weather information comes from the Open-Meteo Forecast API.

The application stores forecast data in the Supabase `weather_cache` table.

- Cached forecasts are reused when they are less than one hour old.
- After one hour, the application requests updated weather data.
- New forecasts are saved in Supabase with a fetch timestamp.

This reduces unnecessary API requests and improves loading efficiency.

## Database

Supabase stores two main tables:

- `showings`: Stores property address, city, showing date, showing time and agent name.
- `weather_cache`: Stores forecast JSON data and its last fetched timestamp.

The database uses UUID identifiers and a unique city constraint for weather caching. Row Level Security and database policies are configured for the prototype.

## Error Handling

The application includes loading messages, error messages and empty states.

If weather information cannot be loaded, the application displays an error or an unavailable forecast message instead of relying on missing weather data.

## Assumptions and Future Improvements

- Weather conditions such as rain, wind and thunderstorms can affect the suitability of a property showing.
- Weather recommendations are guidance, not a guarantee of visitor attendance.
- The current weather endpoint requests an eight-day forecast.
- Forecasts are limited by the data provided by Open-Meteo.
- Authentication and user-specific database access policies would be added before production use.
- Further improvements could include more detailed weather-based recommendations and additional automated tests.

## AI Tool Usage


## AI Tool Usage

ChatGPT was used as an AI assistance tool during development for:

- Project setup and understanding the required implementation.
- Debugging errors and explaining code.
- Developing the weather recommendation logic.
- Supabase integration and database troubleshooting.
- Improving the user interface and responsive design.
- Preparing project documentation.

### AI Mistakes and Corrections

During development, some AI-assisted code required manual corrections and testing.

One example involved the upcoming showings component. Initially, the weather status badge was displayed only when forecast data was available. This meant that appointments without available forecast data did not show a status.

I corrected the conditional rendering by moving the weather status badge outside the forecast-data condition. This allowed the application to display a "Forecast pending" status when weather information was not yet available.

All AI-assisted code was reviewed, adjusted where necessary, and tested during development. Final implementation decisions and testing were performed as part of the development process.
