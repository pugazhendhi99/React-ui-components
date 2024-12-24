# Project Structure

This document outlines the folder structure and the organization of the codebase for `webapp-ref`.

## Overview

Our project is structured to promote separation of concerns, modularity, and ease of maintenance. Here's how the directories and files are organized:

### Top-Level Directories

- `__tests__`: Contains all test cases, separated from the main codebase to keep non-production code isolated.
- `public`: Houses static assets like images and fonts, which are served by Next.js.

### Source Code (`src`)

The `src` directory contains the core functionality of our application, structured as follows:

#### `app`

- Contains all server-driven pages and layouts essential for SEO, along with special utility pages like loading and not found screens.

#### `components`

- Organized into four subcategories reflecting the complexity and reusability of components:
  - `atoms`: Basic building blocks of the UI, such as buttons and icons.
  - `molecules`: Slightly more complex components that consist of multiple atoms, like a card.
  - `organisms`: Complex UI blocks made up of multiple molecules and atoms, suitable for forming sections of pages.
  - `pages`: Client-side pages that are rendered based on server-driven logic to enhance SEO.

#### `api`

- Manages all backend communication and logic:
  - `controller`: Contains folders like `useProfileController` for CRUD operations related to specific features.
  - `apiService.ts`: Facilitates API calls and integrates with services.
  - `axiosClient.ts`: Configured Axios instance for standardized API request handling.
  - `endpoints.ts`: Centralized API endpoints for easy management and updates.

#### `utils`

- Provides utility functions that are widely used throughout the application, promoting code reusability and cleanliness.

#### `props`

- Includes TypeScript definitions for props used in components, ensuring type safety and consistency.

#### `model`

- Defines data structures for API responses and requests, aligning frontend needs with backend structures.

## Conclusion

Our folder structure is designed to support a scalable and maintainable codebase, making it easier for developers to navigate and contribute effectively. Each component and utility is placed thoughtfully to uphold the principles of clean architecture.
