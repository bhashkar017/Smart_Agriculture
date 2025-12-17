# Smart Village Management System (MIS)

A comprehensive "Smart Village" Management Information System (MIS) built with the MERN stack (MongoDB, Express.js, React, Node.js). This application is designed to digitize and streamline various aspects of village administration and resource management.

## Features

-   **Village Mapping:** Interactive map of the village (`VillageMap`).
-   **Farmer Records:** Digital management of farmer data and land records.
-   **Housing Schemes:** Tracking and management of government housing schemes.
-   **Land Management:** Tools for managing land resources (`LandManagement`).
-   **Fertilizer Management:** (Inferred from project context) Tracking fertilizer usage and distribution.

## Tech Stack

-   **Frontend:** React (Vite), React Router, Leaflet (Maps), Framer Motion (Animations), TailwindCSS (inferred).
-   **Backend:** Node.js, Express.js.
-   **Database:** MongoDB.
-   **Authentication:** JWT (JSON Web Tokens).
-   **AI Integration:** Groq API for intelligent features.

## Getting Started

### Prerequisites

-   Node.js installed
-   MongoDB installed locally or a cloud connection string

### Installation

1.  **Clone the repository**
    ```bash
    git clone <your-repo-url>
    cd <repo-name>
    ```

2.  **Install Dependencies**
    ```bash
    # Install server dependencies
    cd server
    npm install

    # Install client dependencies
    cd ../client
    npm install
    ```

3.  **Environment Setup**
    -   Go to the `server` directory.
    -   Create a `.env` file based on `.env.example`.
    -   Add your MongoDB URI, JWT Secret, and Groq API Key.

    ```bash
    cp .env.example .env
    ```

### Running the Application

1.  **Start the Backend Server**
    ```bash
    cd server
    npm start
    ```

2.  **Start the Frontend Client**
    ```bash
    cd client
    npm run dev
    ```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://choosealicense.com/licenses/mit/)
