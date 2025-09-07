# Learnoverse Assignment - Server

This Node.js server fetches a list of 10 YouTube video IDs from a MongoDB database, enriches them with metadata from the YouTube Data API, and exposes a single endpoint for a client application.

## Prerequisites

* Node.js installed
* Access to a MongoDB database (e.g., a free MongoDB Atlas cluster)
* A YouTube Data API v3 key from the Google Cloud Console

## [cite_start]Setup Steps [cite: 31]

1.  **Clone the repository:**
    ```bash
    git clone <your-server-repo-url>
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd learnoverse-assignment-server
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Create a `.env` file** in the root of the `server` folder and add the following variables:
    ```
    MONGO_URI=your_mongodb_connection_string
    YOUTUBE_API_KEY=your_youtube_api_key
    ```

5.  [cite_start]**Seed the Database[cite: 6]:**
    * Connect to your MongoDB database using a tool like MongoDB Compass.
    * Create a database named `learnoverse-db` and a collection named `videos`.
    * Insert 10 documents into the `videos` collection, each with the following structure:
        ```json
        {
          "videoId": "some_youtube_id"
        }
        ```

## [cite_start]Running the Server [cite: 31]

1.  **Start the server:**
    ```bash
    node index.js
    ```

2.  The server will start, and you should see a confirmation message in the terminal: `Server is running on http://localhost:5000`. The API endpoint will be available at `http://localhost:5000/videos`.
