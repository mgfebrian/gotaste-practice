# Filterable List with URL-Synced Global State in Next.js

This project demonstrates a practical example of implementing a filterable list in Next.js, where the global state (such as search queries, sorting, and category filters) is synchronized with the URL query parameters. This approach enables shareable and persistent filter states, allowing users to bookmark or share URLs that reflect the current filter configuration. And Slicing Layout from design reference https://dribbble.com/shots/26538569-Restaurant-Finder-Web-App by Kalyna [Design](https://dribbble.com/kalynadesign)

## Features

- **Global State Management:** Uses [Zustand](https://zustand-demo.pmnd.rs/) for managing filter state (search, sort, liked items, etc.).
- **URL Query Synchronization:** Filter state is reflected in the URL, making it persistent across reloads and shareable.
- **Dynamic Filtering:** List and map update automatically based on filter changes.
- **Category Routing:** Supports category-based filtering via dynamic routes (e.g., `/restaurant`, `/event`, `/hotel`).
- **Shareable URLs:** Users can copy and share URLs to preserve and share their current filter state.

## How It Works

1. **State Initialization:** On page load, the app reads query parameters from the URL and initializes the global state accordingly.
2. **State Updates:** When the user interacts with filters (search, sort, category), the global state updates and the URL query parameters are modified using Next.js router methods.
3. **Persistence:** Reloading or sharing the URL restores the filter state, ensuring a consistent user experience.

## Implementation Highlights

- **Global State:** See [`useRestaurantStore`](stores/restaurantStore.tsx) for state management.
- **Filterable List:** See [`DataList`](app/organisms/DataList.tsx) for the filterable list UI.
- **URL Sync:** Use Next.js hooks (`useRouter`, `useSearchParams`) to read and update query parameters in response to state changes.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and try filtering, sorting, and navigating categories. Observe how the URL updates and persists your filter state.

## Learn More

- [Next.js Routing](https://nextjs.org/docs/app/building-your-application/routing)
- [Zustand State Management](https://zustand-demo.pmnd.rs/)
- [URL Query Parameters in Next.js](https://nextjs.org/docs/app/api-reference/functions/use-search-params)

---
