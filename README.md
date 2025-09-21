# Ice Cream Guessing Game

## Overview
The Ice Cream Guessing Game is a fun web application where players can guess different ice cream flavors. The game allows users to create challenges and join existing ones using unique challenge IDs. It integrates with Firebase for storing and retrieving game challenges.

## Files Description
- **index.html**: Contains the structure of the application, including buttons for creating and joining challenges, input fields for flavor guesses, and sections for displaying challenge IDs.

- **style.css**: Styles the application, including layout, responsiveness, and visual elements like hearts to represent lives.

- **script.js**: Implements the game logic, manages Firebase integration, handles user interactions, and updates the UI based on game events.

 1. **Install Firebase**
   Make sure to include Firebase in your project. You can add it via a CDN in your `index.html` file:
   ```html
   <script src="https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js"></script>
   <script src="https://www.gstatic.com/firebasejs/9.0.0/firebase-database.js"></script>
   ```

2. **Configure Firebase**
   In `script.js`, replace the placeholder configuration with your Firebase project configuration:
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_AUTH_DOMAIN",
       databaseURL: "YOUR_DATABASE_URL",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_STORAGE_BUCKET",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

3. **Run the Application**
   Open `index.html` in your web browser to start playing the game.

## Customization
- **Flavors**: To customize the ice cream flavors, modify the array in `script.js` where flavors are defined.

- **Colors**: Adjust the colors in `style.css` to change the appearance of the game elements.

## Deployment
To deploy the app on Netlify:

1. Create a new site from Git in your Netlify dashboard.
2. Connect your Git repository.
3. Set the build command to `npm run build` if using a build tool, or simply deploy the root directory if it's a static site.
4. Click "Deploy site".