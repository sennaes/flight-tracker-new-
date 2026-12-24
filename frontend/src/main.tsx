//This file connects your React application to the HTML page in the browser.
import { StrictMode } from 'react' //Helps detect potential problems during development.
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/*
document :	Access the webpage's HTML document.
getElementById('root')	: Find the HTML element with ID root.
!	Tell TypeScript to assume the element exists.
createRoot(...)	: Create a React root inside that HTML element. so react can control what gets displayed inside it. and uses index.html to run
.render(...)	: Tell React what to display there.
<App />	Display your App component.
*/