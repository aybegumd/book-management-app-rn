# Book Management App - React Native

This is a **Book Management App** developed using **React Native**. The application allows users to log in with their membership credentials to view books in a list format, perform searches, sort books by categories, view detailed information about each book, and check their availability status. 
Admin users can log in using a special password to perform management tasks such as adding new books, deleting existing ones, and updating the availability status of books.

## Screenshots

### Home Page & Sign Up Page
<p align="center">
  <img src="./assets/screenshots/SignUp.PNG" alt="Sign Up Page" width="45%">
  <img src="./assets/screenshots/HomePage.PNG" alt="Home Page" width="45%">
</p>

### Book List Page & Book Detail Page
<p align="center">
  <img src="./assets/screenshots/BookList.PNG" alt="Book List Page" width="45%">
  <img src="./assets/screenshots/BookDetail.PNG" alt="Book Detail Page" width="45%">
</p>

### Admin Page & Add Book Page 
<p align="center">
  <img src="./assets/screenshots/AdminPage.PNG" alt="Admin Page" width="45%">
    <img src="./assets/screenshots/AddBook.PNG" alt="Add Book Page" width="45%">
</p>

## Setup

1. Start the [backend](https://github.com/aybegumd/book-management-app-backend) (port 8080).
2. Install the dependencies and create your local config:

   ```bash
   npm install
   cp .env.example .env
   ```

3. Set `EXPO_PUBLIC_API_URL` in `.env` to the address of the machine running the backend.
   On a physical phone, use that machine's local network IP instead of `localhost`
   (on macOS: `ipconfig getifaddr en0`). On the Android emulator, use `http://10.0.2.2:8080`.
4. Run `npx expo start`. After changing `.env`, restart with `npx expo start --clear`.
