PhotoFolio - Online Photo Album Application
A modern, feature-rich online photo album application built with React and Firebase that allows users to organize and share their digital photos in custom albums.
🌟 Features

Album Management

Create and view multiple photo albums
Each album can contain multiple images
Real-time synchronization with Firebase


Image Management

Add images to albums with title and URL
Update existing images
Delete images from albums
Hover-based edit/delete controls


Image Viewing

Carousel/slideshow view for browsing images
Next/Previous navigation
Full-screen modal display


Search Functionality

Local search to filter images by title
Real-time search results


User Interface

Responsive design
Loading states with spinners
Toast notifications for user actions
Conditional rendering for better UX



🚀 Technologies Used

Frontend: React.js
Database: Firebase Firestore
Styling: CSS Modules
Notifications: React Toastify
Loading Indicators: React Spinner Material

📋 Prerequisites
Before you begin, ensure you have the following installed:

Node.js (v14 or higher)
npm or yarn package manager
A Firebase account

🔧 Installation

Clone the repository

bash   git clone https://github.com/yourusername/photofolio.git
   cd photofolio

Install dependencies

bash   npm install

Firebase Configuration
The Firebase configuration is already set up in src/firebase.js. However, for production use, you should:

Create your own Firebase project at Firebase Console
Create a Firestore database
Replace the configuration in src/firebase.js with your own credentials


Set up Firestore Database
Create a Firestore database with the following structure:

   albums (collection)
   ├── {albumId} (document)
   │   ├── name: string
   │   ├── createdAt: timestamp
   │   └── images (subcollection)
   │       └── {imageId} (document)
   │           ├── title: string
   │           ├── url: string
   │           └── createdAt: timestamp

Add a default album for testing
Manually add an album named "first" in your Firebase Firestore database:

Collection: albums
Document fields:

name: "first"
createdAt: Current timestamp





🎯 Running the Application

Start the development server

bash   npm start

Open your browser
Navigate to http://localhost:3000

📁 Project Structure
photofolio/
├── public/
│   └── assets/          # Image assets (icons, logo)
├── src/
│   ├── components/
│   │   ├── albumForm/
│   │   │   ├── AlbumForm.js
│   │   │   └── albumForm.module.css
│   │   ├── albumsList/
│   │   │   ├── AlbumsList.js
│   │   │   └── albumsList.module.css
│   │   ├── carousel/
│   │   │   ├── Carousel.js
│   │   │   └── carousel.module.css
│   │   ├── imageForm/
│   │   │   ├── ImageForm.js
│   │   │   └── imageForm.module.css
│   │   ├── imagesList/
│   │   │   ├── ImagesList.js
│   │   │   └── imageList.module.css
│   │   └── navbar/
│   │       ├── Navbar.js
│   │       └── navbar.module.css
│   ├── App.js
│   ├── App.module.css
│   ├── firebase.js
│   └── index.js
├── package.json
└── README.md
🎨 Component Overview
AlbumsList
Main component that displays all albums and manages album creation.

Fetches albums from Firebase on mount
Handles album selection to view images
Conditionally renders AlbumForm

AlbumForm
Form component for creating new albums.

Input field for album name
Submit and clear functionality
Integrated with Firebase to add albums

ImagesList
Displays all images within a selected album.

Real-time image fetching from Firebase
Search functionality
Hover effects for edit/delete actions
Conditional rendering of ImageForm and Carousel

ImageForm
Form for adding or updating images.

Input fields for title and URL
Prefills data when editing
Handles both add and update operations

Carousel
Modal component for viewing images in slideshow mode.

Next/Previous navigation
Close button
Full-screen overlay

Navbar
Application header with logo and branding.

📝 Usage Guide
Creating an Album

Click the "Add album" button
Enter album name in the form
Click "Create" button
Album appears in the list

Adding Images

Click on any album
Click "Add image" button
Enter image title and URL
Click "Add" button
Image appears in the album

Updating Images

Navigate to an album
Hover over an image
Click the edit icon (pencil)
Modify title or URL
Click "Update" button

Deleting Images

Navigate to an album
Hover over an image
Click the delete icon (trash bin)
Image is removed

Viewing Images in Carousel

Click on any image in the album
Use next/previous buttons to navigate
Click close or outside to exit

Searching Images

In the images view, click the search icon
Type your search query
Images filter in real-time