# pennywise-app

The mobile app for Pennywise, a personal expense tracker. It is written in TypeScript with React Native and Expo, and it works with the pennywise-backend API.

## Status

A personal project. It is not published to any app store yet.

## Features

- **Sign-in:** log in and manage your session.
- **Categories:** create, read, update and delete income and expense categories.
- **Transactions:** record income and expenses, and list them by date range.
- **Accounts:** several accounts, with transfers between them.
- **Budgets:** set budgets and get a warning when a budget is exceeded.
- **Recurring transactions:** repeat an income or expense on a schedule. An end date is required.
- **Bulk upload:** import a set of transactions from a file.
- **Themes:** light and dark themes.
- **Permissions:** image access is requested with the user's consent before use.

## Stack

- TypeScript and React Native
- Expo, with app.json and eas.json for builds
- React Context for the theme
- Firebase configuration in google-services.json, for Android

## Project layout

- app: screens and routes
- components: shared UI
- hooks: data and state hooks
- constants: shared constants
- themes.ts and ThemeContext.tsx: theme definitions and provider

## Running it

You need Node.js, the Expo tools, and a running pennywise-backend.

~~~
npm install
npx expo start
~~~

Point the app at your backend address before running it.

## Notes

- Some pages show ads.
