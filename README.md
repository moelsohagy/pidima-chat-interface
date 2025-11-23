# Pidima Chat Interface - Frontend Challenge

This project is a functional chat interface built with pure HTML, CSS, and vanilla JavaScript, fulfilling the requirements of the frontend developer task.

## Design Decisions

### 1. Format: Floating Popup Window

I chose the **floating popup window** (similar to Intercom) for several reasons:
- **Non-intrusive UX:** It allows users to access help without leaving their current context on the page.
- **Scalability:** This format is easily adaptable. It can remain a simple chat widget or be expanded with more features (like help articles) without requiring a full-page layout.
- **Technical Showcase:** It effectively demonstrates skills in CSS positioning, z-index management, and JavaScript for stateful UI toggling.

### 2. Advanced Features

I implemented two advanced features to showcase a broader range of frontend skills.

#### Dark/Light Theme Toggle
- **Modern Feature:** It's a common and expected feature in modern web applications, showing an awareness of current UX trends.
- **CSS Proficiency:** It's an excellent way to demonstrate the use of CSS Custom Properties (variables) for theming, making the codebase clean and easy to maintain.
- **Accessibility:** Providing a dark mode option can reduce eye strain for users in low-light environments.
- **Persistence:** The user's theme choice is saved to `localStorage`, so it persists across sessions, demonstrating an understanding of client-side storage.

#### Message Status (Sent/Delivered/Read)
- **Enhanced User Feedback:** This feature provides users with clear, real-time status updates on their messages, which is a standard convention in modern chat applications and greatly improves the user experience.
- **Asynchronous UI Management:** It demonstrates the ability to manage and reflect asynchronous states in the UI. The status icons change as the "backend" (simulated via `setTimeout`) processes the message, mimicking real-world network communication.
- **Advanced CSS Techniques:** The implementation uses CSS data attributes (`data-status`) and the `::before` pseudo-element to dynamically render different status icons and colors. This is an efficient technique that avoids adding extra HTML elements for each state.

### 3. Code Structure: Separate Files

- **Maintainability:** I separated the HTML, CSS, and JavaScript into `index.html`, `style.css`, and `script.js`. This is a standard best practice that makes the code significantly easier to read, debug, and maintain compared to a single-file approach.
- **Organization:** It enforces a clean separation of concerns, which is a core principle of good software architecture.

### 4. UI/UX and Animations

- **Clarity and Simplicity:** The UI is clean and intuitive, with clear visual distinctions between user and bot messages.
- **Animations:** Subtle animations on message appearance and chat window toggling provide a smoother, more polished user experience without being distracting.
- **Responsiveness:** The chat window is fully responsive. On larger screens, it's a popup, but on mobile devices (<= 480px), it transitions to a full-screen view for better usability on smaller viewports.

## Assumptions

- **AI Integration:** The JavaScript logic is centered around the `integrateWithPidimaAI` function, which is responsible for connecting to a real AI backend using the standard `fetch` API.
  - It makes a `POST` request to a hypothetical endpoint (`https://api.pidima.ai/v1/chat`). This URL must be replaced with the actual API endpoint provided by Pidima's documentation.
  - For a better user experience, a "typing indicator" is displayed while waiting for the API response.
  - The implementation includes robust error handling to inform the user if the AI response fails to load.
- **Initial State:** The chat window starts with a welcome message from the bot to immediately engage the user.
- **Browser Support:** The code uses modern but widely-supported features like CSS Custom Properties, Flexbox, and ES6 JavaScript, ensuring compatibility with all target browsers (Chrome, Firefox, Safari). No polyfills were deemed necessary for this scope.
