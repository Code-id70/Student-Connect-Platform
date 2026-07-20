##--Student Connect - Academic Social Engagement Platform--##

npm run dev##--Application Description--##
Student Connect is a modern academic social engagement platform developed as a React Single-Page Application (SPA) for Student Graduate Institute of Technology. The platform provides students with a dedicated, professional online environment to connect, share academic content, and build meaningful peer networks within a structured space that prioritises academic integrity and professionalism over the entertainment-focused features typical of commercial social media platforms.

The application operates entirely within the browser using client-side technologies, with all data persisted through browser localStorage. No backend server, database, or server-side language is required, demonstrating the power of modern front-end development techniques for creating fully functional, data-persistent web applications.

##--Key Features--##
User Registration System: Complete registration form with real-time validation, inline error messages, and live profile preview that updates as the user types

Professional Profile Display: Dynamic profile view that displays all registered user information with avatar initials and interest tags

Interactive Social Feed: Complete post management system allowing users to create, like, and delete academic posts

Client-Side Routing: Seamless navigation between five distinct views without page reloads using React Router v6

Data Persistence: All user data and posts are automatically saved to and restored from browser localStorage

Responsive Design: Fully responsive interface that adapts gracefully to desktop, tablet, and mobile viewport sizes

Professional Styling: Student Connect institutional branding with CSS transitions and animations for enhanced user experience

##--Component Architecture
The application follows a modular component-based architecture with the following structure:--##

Component Location Responsibility
App src/App.jsx Root component, wraps application in Context Provider, defines all routes
Navbar src/components/common/Navbar.jsx Persistent navigation bar using React Router Link components
Footer src/components/common/Footer.jsx Persistent footer with institutional information
Home src/views/Home.jsx Landing page with hero section and feature cards
About src/views/About.jsx Informational view with purpose, guidelines, and contact info
SignUp src/views/SignUp.jsx Controlled registration form with real-time validation
ProfilePreview src/components/profile/ProfilePreview.jsx Live preview panel receiving data via props
Profile src/views/Profile.jsx Displays registered user profile from global state
Feed src/components/feed/Feed.jsx Manages posts array and renders CreatePost and Post components
CreatePost src/components/feed/CreatePost.jsx Controlled textarea for composing and submitting posts
Post src/components/feed/Post.jsx Individual post card with like and delete functionality
Global State Management
The application uses React's Context API combined with the useReducer hook for global state management. The AppContext manages:

User Profile Object: The currently registered student's complete profile data

Posts Array: All feed posts including content, timestamps, like counts, and like statuses

The following actions are handled by the reducer:

REGISTER_USER: Stores the new user profile in global state and localStorage

ADD_POST: Adds a new post to the beginning of the posts array

TOGGLE_LIKE: Increments/decrements like count and toggles liked status for a specific post

DELETE_POST: Removes a post from the posts array by its unique ID

External Resources and References
The following external resources, documentation, and tutorials were consulted during the development of this application:

Official Documentation
React Documentation (2023) 'Main Concepts: Components and Props', React.dev. Available at: https://react.dev/learn/thinking-in-react

React Router Documentation (2023) 'React Router v6 Tutorial', React Router. Available at: https://reactrouter.com/en/main/start/tutorial

Vite Documentation (2023) 'Getting Started with Vite', Vitejs.dev. Available at: https://vitejs.dev/guide/

MDN Web Docs (2023) 'LocalStorage', Mozilla Developer Network. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

MDN Web Docs (2023) 'Using CSS Media Queries', Mozilla Developer Network. Available at: https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries

##--Reference Books--##
Banks, A. and Porcello, E. (2020) Learning React: Modern Patterns for Developing React Apps. 2nd edn. Sebastopol: O'Reilly Media.

Chinnathambi, K. (2021) Learning React: A Hands-On Guide to Building Web Applications Using React and Redux. 2nd edn. Boston: Addison-Wesley Professional.

Meyer, E.A. (2018) CSS: The Definitive Guide. 4th edn. Sebastopol: O'Reilly Media.

Tutorials and Articles
Wieringa, R.J. (2020) 'Design Science Methodology for Information Systems and Software Engineering', Springer, pp. 45-78.

Eisenman, E. (2021) 'Building React Applications with Context API', Frontend Masters, available at: https://frontendmasters.com/courses/complete-react-v6/

##--Complete Step-by-Step Setup Instructions
Follow these detailed instructions to set up, run, and use the Student Connect application on your local machine. Each step includes verification checks to ensure successful execution.--##

Part 1: Prerequisites Verification
Before beginning the installation process, verify that your system meets the following requirements:

Step 1.1: Check Node.js Installation

Open a terminal or command prompt:

Windows: Press Windows + R, type cmd, and press Enter

macOS: Press Cmd + Space, type Terminal, and press Enter

Linux: Press Ctrl + Alt + T

In the terminal, type the following command and press Enter:

text
node --version
Expected output: A version number starting with v18. or higher (e.g., v18.17.0 or v20.10.0)

If Node.js is not installed or version is below 18:

Visit https://nodejs.org/

Download the LTS (Long Term Support) version for your operating system

Run the installer and follow the installation wizard

Ensure the option "Add to PATH" is selected during installation

Restart your terminal after installation completes

Run node --version again to verify

Step 1.2: Check npm Installation

In the same terminal, type the following command:

text
npm --version
Expected output: A version number (e.g., 9.6.7 or 10.2.3)

Note: npm is automatically installed with Node.js, so if Node.js is installed correctly, npm should also be available

Step 1.3: Verify System Resources

Disk Space: Ensure at least 500MB of free disk space (the node_modules folder typically uses 200-300MB)

RAM: At least 4GB of RAM recommended for smooth development server operation

Internet Connection: Required for initial dependency installation only

Part 2: Download and Extract Project
Step 2.1: Download the Project ZIP File

Navigate to your learning management system or email where the assignment submission was uploaded

Download the Student-connect.zip file to your computer

Remember the download location (typically the Downloads folder)

Step 2.2: Extract the ZIP File

Windows Users:

Navigate to the Downloads folder (or wherever the ZIP file was saved)

Right-click on Student-connect.zip

Select "Extract All..." from the context menu

Choose a destination folder (e.g., Desktop or Documents)

Click "Extract"

A folder named Student-connect will be created

macOS Users:

Navigate to the Downloads folder

Double-click on Student-connect.zip

The file will automatically extract to a folder named Student-connect in the same location

Drag the extracted folder to your desired location (e.g., Desktop)

Linux Users:

Open a terminal

Navigate to the Downloads folder: cd ~/Downloads

Extract using the command: unzip Student-connect.zip -d ~/Desktop/

The folder will be extracted to your Desktop

Step 2.3: Verify Extraction

Open the extracted Student-connect folder

Confirm you can see the following files and folders:

package.json

index.html

src/ folder

public/ folder

vite.config.js

Part 3: Open Project in Visual Studio Code
Step 3.1: Install Visual Studio Code (If Not Already Installed)

Visit https://code.visualstudio.com/

Download the version for your operating system

Run the installer with default settings

Launch VS Code after installation completes

Step 3.2: Open the Project Folder

Method A - Using VS Code Interface:

Launch Visual Studio Code

Click "File" in the top menu bar

Select "Open Folder..." (Windows/Linux) or "Open..." (macOS)

Navigate to the extracted Student-connect folder

Click "Select Folder" or "Open"

Method B - Using Command Line (Alternative):

Open a terminal

Navigate to the project folder: cd path/to/Student-connect

Type: code .

Press Enter - VS Code will open with the project folder

Step 3.3: Open the Integrated Terminal in VS Code

In VS Code, click "Terminal" in the top menu bar

Select "New Terminal" from the dropdown menu

A terminal panel will appear at the bottom of the VS Code window

Verify that the terminal shows the project path (e.g., PS C:\Users\YourName\Desktop\Student-connect> on Windows or yourname@computer:~/Desktop/Student-connect$ on macOS/Linux)

Part 4: Install Dependencies
Step 4.1: Run npm Install Command

In the VS Code integrated terminal, type the following command and press Enter:

bash
npm install
What happens during installation:

npm reads the package.json file in the project root

It downloads all listed dependencies from the npm registry

Dependencies are saved to the node_modules folder

A package-lock.json file is created or updated

Step 4.2: Monitor Installation Progress

You will see a progress indicator with a spinning character

Lines of text will show which packages are being downloaded

The process typically takes 2-5 minutes depending on internet speed

Expected output (successful installation):

text
added 247 packages, and audited 248 packages in 3s

45 packages are looking for funding
run `npm fund` for details

found 0 vulnerabilities
Step 4.3: Verify Installation

In the VS Code Explorer panel (left sidebar), check that a node_modules folder now appears

This folder should not be empty - it contains hundreds of subfolders

Important: The node_modules folder is listed in .gitignore and should NOT be included in any submission ZIP files

Troubleshooting Installation Issues:

Issue Solution
npm install is very slow Try using a different npm registry: npm install --registry=https://registry.npmmirror.com
Error about Python or build tools Install Windows Build Tools: npm install --global windows-build-tools (Windows only)
EACCES permission errors (macOS/Linux) Do NOT use sudo. Fix npm permissions: mkdir ~/.npm-global then npm config set prefix '~/.npm-global'
Network timeout errors Check your internet connection, then try again: npm install --network-timeout=100000
Part 5: Start the Development Server
Step 5.1: Run the Development Command

In the VS Code integrated terminal, type the following command and press Enter:

bash
npm run dev
What happens when you run this command:

Vite starts a development server

The server bundles your React application

Hot Module Replacement (HMR) is enabled for instant updates

The server listens for connections on a specific port

Step 5.2: Interpret Terminal Output

You should see output similar to this:

text
VITE v4.4.0 ready in 328 ms

➜ Local: http://localhost:5173/
➜ Network: use --host to expose
➜ press h to show help
Key information from this output:

VITE v4.4.0 - The version of Vite being used

ready in 328 ms - How long the server took to start (will vary by computer)

Local: http://localhost:5173/ - The URL where your application is running

Step 5.3: Open the Application in Your Browser

Method A - Click the Link:

In the VS Code terminal, hold Ctrl (Windows/Linux) or Cmd (macOS)

Click on http://localhost:5173/

Your default browser will open with the application

Method B - Manual URL Entry:

Open your preferred web browser (Chrome, Firefox, or Edge recommended)

In the address bar, type: http://localhost:5173

Press Enter

Step 5.4: Verify Application is Running

You should see the Student Connect home page with:

The Student Connect logo/title

A hero section with the platform name and slogan

Three feature cards (Connect with Peers, Share Academic Ideas, Build Your Profile)

A blue "Register Now" button

If the page does not load:

Check that the terminal still shows the server is running (not crashed)

Try a different port if 5173 is busy (look for output like http://localhost:5174/)

Check for any error messages in red text in the terminal

Ensure no firewall is blocking the connection

Part 6: Using the Application
Step 6.1: Register a New User Account

On the home page, click the "Register Now" button

You will be navigated to the Sign-Up form (URL changes to /signup without page reload)

Complete the registration form with the following required fields:

Field Requirement Example
Full Name Cannot be empty John Smith
Student Number At least 6 digits, numbers only 2024001234
Campus Select from dropdown Johannesburg
Email Address Must contain @ and valid domain john.smith@my.Student.ac.za
Password Minimum 8 characters password123
Confirm Password Must match Password password123
Interests Select at least one Programming, Design, etc.
Short Bio Minimum 20 characters I am a third-year Computer Science student passionate about web development.
Terms and Conditions Must be checked ✓
Observe the live profile preview on the right side of the form updating as you type

If any field is invalid, an error message will appear directly beneath that field

Once all fields are valid, click the "Register" button

Step 6.2: View Your Profile

After successful registration, you will be automatically redirected to the Profile view

Your profile displays:

Circular avatar with your initials

Full name

Student number

Registered campus

Email address

Selected interests (displayed as coloured tags)

Bio text

Statistics row (Posts, Connections, Groups - static for demonstration)

Step 6.3: Navigate to the Feed

Click "Feed" in the navigation bar at the top of the page

You will see the CreatePost component with a textarea

Below the textarea, any existing posts will be displayed

Step 6.4: Create a Post

In the textarea, type an academic post (e.g., "Has anyone found good resources for studying React hooks?")

Click the "Post" button

Your post will immediately appear at the top of the feed with:

Your username (from registration)

Current timestamp

Post content

Like button with 0 likes

Delete button

Step 6.5: Interact with Posts

To like a post:

Click the ❤️ 0 Likes button on any post

The button will change appearance (colour, filled icon)

The like count will increase by 1

Click again to unlike - the count will decrease by 1 and appearance reverts

To delete a post:

Click the 🗑️ Delete button on one of your posts

A confirmation dialog will appear: "Are you sure you want to delete this post?"

Click "OK" to delete or "Cancel" to keep the post

If confirmed, the post disappears immediately

Step 6.6: Test Data Persistence

Create several posts with different content

Like some of the posts

Close your browser tab completely (not just navigate away)

Reopen the application by navigating to http://localhost:5173 again

Click "Feed" in the navigation bar

Verify that:

Your posts are still present

Like counts are preserved

Like statuses (which posts you liked) are preserved

You may need to re-register if you closed the browser completely (user data is also persisted)

Step 6.7: View About Page

Click "About" in the navigation bar

Review the:

Platform purpose statement

Community guidelines (minimum 5 items)

Contact information (email and campus address)

Part 7: Stopping the Development Server
When you have finished using the application, you should properly stop the development server:

Step 7.1: Stop the Server

Return to the VS Code terminal where the server is running

Press Ctrl + C on Windows/Linux or Cmd + C on macOS

You will see a prompt: Terminate batch job (Y/N)? (Windows) or just a termination message (macOS/Linux)

Type Y and press Enter (Windows) or simply confirm (macOS/Linux)

Step 7.2: Verify Server Stopped

The terminal prompt returns (e.g., PS C:\...> or $)

You can no longer access the application at http://localhost:5173 (browser will show "Unable to connect")

Step 7.3: Close VS Code

You can now close Visual Studio Code

The application will not run again until you repeat Part 5 (Start the Development Server)

Part 8: Running the Application Again (Future Sessions)
When you want to use the application again after closing it:

Open Visual Studio Code

Use File > Open Folder to open the Student-connect project folder

Open a new terminal (Terminal > New Terminal)

Type npm run dev and press Enter

Click the local URL to open in your browser

Note: All previously created posts and user data will still be present because they are saved in localStorage, which persists in your browser even after the server stops.

Part 9: Troubleshooting Common Issues
Issue Cause Solution
npm install fails with "unable to resolve dependency tree" Version conflicts in package.json Delete node_modules folder and package-lock.json, then run npm install again
Application shows blank white page JavaScript error or missing dependency Open browser developer tools (F12), check Console tab for red error messages
Posts disappear after page refresh localStorage data corrupted In browser DevTools, go to Application > LocalStorage and delete Student_posts and Student_user, then re-register
"Cannot find module" error Missing dependency Run npm install again to ensure all dependencies are installed
Port 5173 is already in use Another application using the port Vite will automatically use next available port (5174, 5175, etc.). Check terminal for the correct URL
Styles not loading correctly CSS Module import issue Check that component files import styles as import styles from './Component.module.css' and use className={styles.className}
Live profile preview not updating Props not flowing correctly Open React DevTools to verify that formData state is updating in SignUp component
Like button toggle not working Reducer logic issue Check browser console for errors; verify TOGGLE_LIKE action is being dispatched with correct payload
Part 10: Creating a Distribution ZIP (For Submission)
When you are ready to submit your assignment, create a distribution ZIP file WITHOUT the node_modules folder:

Step 10.1: Clean the Project

In the VS Code terminal, ensure the development server is stopped (Ctrl+C)

Delete the node_modules folder if it exists:

Windows (Command Prompt): rmdir /s node_modules

Windows (PowerShell): Remove-Item -Recurse -Force node_modules

macOS/Linux: rm -rf node_modules

Step 10.2: Create the ZIP File

Windows Users:

Navigate to the Student-connect folder in File Explorer

Select all contents of the folder (NOT the folder itself, but all files and folders inside)

Right-click on the selected items

Choose "Send to" > "Compressed (zipped) folder"

Name the ZIP file: StudentNumber_WebTech512_Assignment.zip (replace with your actual student number)

macOS Users:

Navigate to the Student-connect folder in Finder

Select all contents of the folder

Right-click (or Ctrl+click) on the selected items

Choose "Compress X items"

Rename the resulting Archive.zip to StudentNumber_WebTech512_Assignment.zip

Linux Users:

Open a terminal in the parent directory of the project

Run: zip -r StudentNumber*WebTech512_Assignment.zip Student-connect/ -x "*/node*modules/*"

Step 10.3: Verify ZIP File Size

The ZIP file should be less than 50MB as required

Typical size is 200KB - 2MB (without node_modules)

If your ZIP is larger than 50MB, you likely included the node_modules folder

Part 11: Quick Reference Commands
Command Purpose When to Use
node --version Check Node.js version Before starting, to verify prerequisites
npm --version Check npm version Before starting, to verify prerequisites
npm install Install all dependencies First time setting up project, or after cloning
npm run dev Start development server Every time you want to run the application
Ctrl+C Stop development server When finished using the application
npm run build Create production build Before deploying to a web server (advanced)
Browser Compatibility
The Student Connect application has been tested and verified to work correctly on the following browsers:

Browser Minimum Version Status
Google Chrome 90+ Fully compatible
Mozilla Firefox 88+ Fully compatible
Microsoft Edge 90+ Fully compatible
Safari 14+ Compatible (limited testing)
Note: The application requires JavaScript to be enabled in the browser. LocalStorage must be available (not in private/incognito mode for some browsers).

Known Limitations
The following limitations exist within the current implementation, primarily due to the requirement that no backend server be used:

Single User Only: The application stores only one user profile at a time. Registering a new user overwrites the previous user data.

No Authentication System: There is no login functionality - the application assumes the registered user is the current user.

No Comment System: While likes are implemented, comments on posts are not supported.

No Post Editing: Posts cannot be edited after creation (only deleted).

No Image Uploads: Posts are limited to text content only.

LocalStorage Limitations: Maximum storage is limited to 5-10MB depending on browser, and data is specific to the browser and device used.

##--Academic Integrity Declaration--##
I hereby declare that this assignment, including all code, documentation, and design work, is my own original work. All external resources, documentation, and tutorials consulted during the development process have been properly referenced in the References section of this README and within the assignment report.

I understand that copying source code from peers, online repositories, code-sharing platforms, or generative AI tools without substantive modification and demonstrated comprehension constitutes academic misconduct. I confirm that I have read and understood the Student Graduate Institute of Technology's Academic Integrity Policy.
