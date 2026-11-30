# \# My Movie App

# 

# A mobile movie discovery app built with Expo and React Native. Browse movies, search titles, read reviews, and manage a personal watchlist with Appwrite authentication.

# 

# \## Features

# 

# \- Browse latest and trending movies

# \- Search movies

# \- View movie details and reviews

# \- Create an account with email and password

# \- Optional Google OAuth support

# \- Save movies to a personal watchlist

# \- Like movies and persist preferences per user

# \- Responsive mobile-first UI

# 

# \## Tech Stack

# 

# \- Expo SDK 58

# \- React Native

# \- Expo Router

# \- TypeScript

# \- NativeWind

# \- TMDB API

# \- Appwrite Authentication and Account Preferences

# 

# \## Requirements

# 

# \- Node.js

# \- npm

# \- Expo-compatible device or emulator

# \- TMDB API credentials

# \- Appwrite project

# 

# \## Installation

# 

# Clone the repository and install dependencies:

# 

# ```bash

# git clone https://github.com/YOUR\_USERNAME/my-movie-app.git

# cd my-movie-app

# npm install

# ```

# 

# Create your local environment file:

# 

# ```bash

# copy .env.example .env

# ```

# 

# Add your credentials to `.env`:

# 

# ```env

# EXPO\_PUBLIC\_MOVIE\_API\_KEY=your\_tmdb\_api\_key

# EXPO\_PUBLIC\_APPWRITE\_PROJECT\_ID=your\_appwrite\_project\_id

# EXPO\_PUBLIC\_APPWRITE\_DATABASE\_ID=your\_appwrite\_database\_id

# EXPO\_PUBLIC\_APPWRITE\_COLLECTION\_ID=your\_appwrite\_collection\_id

# ```

# 

# Never commit `.env`.

# 

# \## Appwrite Setup

# 

# 1\. Create or restore an Appwrite project.

# 2\. Add Android platform with package name `com.mymovieapp`.

# 3\. Add iOS platform with bundle identifier `com.mymovieapp`.

# 4\. Enable Email/Password authentication.

# 5\. Enable Google OAuth only if Google credentials are configured.

# 6\. Create a database and search analytics collection.

# 7\. Add these collection attributes:

# &#x20;  - `searchTerm`

# &#x20;  - `movie\_id`

# &#x20;  - `count`

# &#x20;  - `title`

# &#x20;  - `poster\_url`

# 8\. Add the database and collection IDs to `.env`.

# 

# Movie watchlists and liked movies are stored in Appwrite Account Preferences for each authenticated user.

# 

# \## Running the App

# 

# Start the Expo development server:

# 

# ```bash

# npx expo start

# ```

# 

# Clear Expo cache if configuration changes are not detected:

# 

# ```bash

# npx expo start -c

# ```

# 

# Run checks:

# 

# ```bash

# npx tsc --noEmit

# npx expo lint

# ```

# 

# \## Project Structure

# 

# ```text

# src/app/          Expo Router screens

# src/context/      Authentication and movie state

# components/       Reusable UI components

# services/         TMDB and Appwrite services

# constants/        Images and icons

# assets/           App images, icons, and fonts

# ```

# 

# \## License

# 

# This project is created for learning and portfolio purposes.

# \# Welcome to your Expo app 👋

# 

# This is an \[Expo](https://expo.dev) project created with \[`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

# 

# \## Get started

# 

# 1\. Install dependencies

# 

# &#x20;  ```bash

# &#x20;  npm install

# &#x20;  ```

# 

# 2\. Start the app

# 

# &#x20;  ```bash

# &#x20;  npx expo start

# &#x20;  ```

# 

# In the output, you'll find options to open the app in a

# 

# \- \[development build](https://docs.expo.dev/develop/development-builds/introduction/)

# \- \[Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)

# \- \[iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)

# \- \[Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

# 

# You can start developing by editing the files inside the \*\*app\*\* directory. This project uses \[file-based routing](https://docs.expo.dev/router/introduction).

# 

# \## Get a fresh project

# 

# When you're ready, run:

# 

# ```bash

# npm run reset-project

# ```

# 

# This command will move the starter code to the \*\*app-example\*\* directory and create a blank \*\*app\*\* directory where you can start developing.

# 

# \### Other setup steps

# 

# \- To set up ESLint for linting, run `npx expo lint`, or follow our guide on \["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)

# \- If you'd like to set up unit testing, follow our guide on \["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)

# \- Learn more about the TypeScript setup in this template in our guide on \["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

# 

# \## Learn more

# 

# To learn more about developing your project with Expo, look at the following resources:

# 

# \- \[Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our \[guides](https://docs.expo.dev/guides).

# \- \[Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

# 

# \## Join the community

# 

# Join our community of developers creating universal apps.

# 

# \- \[Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.

# \- \[Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.



