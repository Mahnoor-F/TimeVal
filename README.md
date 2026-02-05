# 🕒 TIMEVAL — The Aesthetic Digital Clock

**TimeVal** is a modern and highly customizable digital clock application. Built for users who love a clean look, it provides real-time time and date tracking with a sleek "Glassmorphism" design and fully personalizable visuals.

---

## ✨ Key Features

* **Real-Time Accuracy:** Displays a precise digital clock with a 12-hour format (AM/PM) and the full current date.
* **Custom Backgrounds:** Users can upload their own images to set as the clock's background. It even remembers your previous image!
* **Full Color Customization:** Change the background color and the text color using a built-in color picker to match your desk setup or mood.
* **Smart Settings Modal:** A smooth, slide-in side menu (Settings) that allows you to control the app's look without cluttering the main screen.
* **Persistent Memory:** Uses **Browser LocalStorage** to save your custom colors and background images, so your settings stay the same even after a refresh.
* **Responsive & Fluid UI:** Fully responsive design built with **Tailwind CSS**, featuring high-end fonts like *Orbitron* for a futuristic feel.
* **Interactive Controls:** Smooth transitions, hover effects, and a "Reset" feature to easily switch back to previous settings.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5 & Vanilla JavaScript
* **Styling:** Tailwind CSS (v4)
* **Fonts:** Orbitron & Poppins (via Google Fonts)
* **Icons:** Font Awesome
* **Storage:** LocalStorage API (for saving user preferences)

---

## 🚀 Getting Started

Follow these steps to run the project locally:

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/Mahnoor-F/TimeVal.git](https://github.com/Mahnoor-F/TimeVal.git)
    cd TimeVal
    ```

2.  **Styles Setup:**
    Since this uses Tailwind CSS v4, you can run the compiler to watch for changes:
    ```bash
    npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
    ```

3.  **Launch Project:**
    Open the `index.html` file in any modern web browser to see the clock in action.

---

## 📂 Project Structure

* `index.html`: The core structure, including the clock display and the settings modal.
* `script.js`: Handles the real-time clock logic, color picking, image uploads, and data persistence.
* `input.css`: Contains Tailwind directives and custom theme configurations (fonts & breakpoints).
* `output.css`: The processed CSS file used for the final styling.

---

## 👤 Author

* **Created by:** Mahnoor
* **GitHub:** [https://github.com/Mahnoor-F](https://github.com/Mahnoor-F)