# My Movie App

A mobile movie discovery app built with Expo, React Native, Expo Router, TMDB, and Appwrite.

## Features

- Browse popular and trending movies
- Search movies with pagination
- Movie details, cast, crew, genres, and production companies
- Genre and production company movie collections
- User authentication with Appwrite
- Watchlist, liked, watched, and favorite movie lists
- User ratings and reviews stored in Appwrite
- Profile list pages for Likes, Films, and Reviews
- Responsive dark movie-focused interface

## Tech stack

- Expo SDK 58
- React Native
- TypeScript
- Expo Router
- NativeWind
- TMDB API
- Appwrite

## Requirements

- Node.js
- npm
- Expo Go or an Expo development build
- TMDB API access token
- Appwrite project

## Installation

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd my-movie-app
npm install
npx expo start
```

## Environment variables

Create a local `.env` file from `.env.example`:

```env
EXPO_PUBLIC_MOVIE_API_KEY=
EXPO_PUBLIC_APPWRITE_PROJECT_ID=
EXPO_PUBLIC_APPWRITE_DATABASE_ID=
EXPO_PUBLIC_APPWRITE_COLLECTION_ID=
EXPO_PUBLIC_APPWRITE_REVIEWS_COLLECTION_ID=
```

Never commit `.env`. It is excluded by `.gitignore`.

## Appwrite setup

Create an Appwrite project and add the application platform:

```text
com.mymovieapp
```

Create one database with these collections.

### Trending collection

Attributes:

```text
searchTerm   String
movie_id     Integer
count        Integer
title        String
poster_url   String
```

Add an equal index for `movie_id`.

### Reviews collection

Attributes:

```text
userName   String
user_id    String
movie_id   Integer
rating     Integer
content    String
```

Recommended permissions:

- Read: Any
- Create: Users
- Update/Delete: document owner

Add equal indexes for:

- `user_id`
- `movie_id`

## Commands

Start development server:

```bash
npx expo start
```

Run type checking:

```bash
npx tsc --noEmit
```

Run linting:

```bash
npx expo lint
```

## Project structure

```text
src/app/                 Expo Router screens
src/context/             Authentication and movie preferences
components/              Reusable UI components
services/api.ts          TMDB API requests
services/appwrite/       Appwrite client, trending, and review services
constants/               Assets and colors
interfaces/              Shared TypeScript interfaces
assets/                  Images and icons
```

## Security notes

- Do not commit `.env` files.
- Do not commit Appwrite API keys or private credentials.
- Expo public environment variables are bundled into the client application.
- Configure Appwrite permissions carefully before deploying.

## License

This project is for portfolio and educational purposes.
# My Movie App

A mobile movie discovery app built with Expo and React Native. Browse movies, search titles, read reviews, and manage a personal watchlist with Appwrite authentication.

## Features

- Browse latest and trending movies
- Search movies
- View movie details and reviews
- Create an account with email and password
- Optional Google OAuth support
- Save movies to a personal watchlist
- Like movies and persist preferences per user
- Responsive mobile-first UI

## Tech Stack

- Expo SDK 58
- React Native
- Expo Router
- TypeScript
- NativeWind
- TMDB API
- Appwrite Authentication and Account Preferences

## Requirements

- Node.js
- npm
- Expo-compatible device or emulator
- TMDB API credentials
- Appwrite project

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/my-movie-app.git
cd my-movie-app
npm install
```

Create your local environment file:

```bash
copy .env.example .env
```

Add your credentials to `.env`:

```env
EXPO_PUBLIC_MOVIE_API_KEY=your_tmdb_api_key
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_appwrite_project_id
EXPO_PUBLIC_APPWRITE_DATABASE_ID=your_appwrite_database_id
EXPO_PUBLIC_APPWRITE_COLLECTION_ID=your_appwrite_collection_id
```

Never commit `.env`.

## Appwrite Setup

1. Create or restore an Appwrite project.
2. Add Android platform with package name `com.mymovieapp`.
3. Add iOS platform with bundle identifier `com.mymovieapp`.
4. Enable Email/Password authentication.
5. Enable Google OAuth only if Google credentials are configured.
6. Create a database and search analytics collection.
7. Add these collection attributes:
   - `searchTerm`
   - `movie_id`
   - `count`
   - `title`
   - `poster_url`
8. Add the database and collection IDs to `.env`.

Movie watchlists and liked movies are stored in Appwrite Account Preferences for each authenticated user.

## Running the App

Start the Expo development server:

```bash
npx expo start
```

Clear Expo cache if configuration changes are not detected:

```bash
npx expo start -c
```

Run checks:

```bash
npx tsc --noEmit
npx expo lint
```

## Project Structure

```text
src/app/          Expo Router screens
src/context/      Authentication and movie state
components/       Reusable UI components
services/         TMDB and Appwrite services
constants/        Images and icons
assets/           App images, icons, and fonts
```

## License

This project is created for learning and portfolio purposes.
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
