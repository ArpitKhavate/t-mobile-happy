# T-Mobile Sentiment Map

A full-stack application that displays T-Mobile sentiment scores across US states on an interactive map with hover tooltips - using mock data for rapid development.

## Technology Stack

### Backend
- **FastAPI** - Python web framework for REST API
- **No Database Required** - Mock data stored in memory
- **CORS Middleware** - Enable frontend communication

### Frontend
- **React** (with Vite)
- **react-simple-maps** - US map visualization with state polygons
- **Axios** - HTTP client for API calls
- **TailwindCSS** - Styling
- **Tooltip component** - For state hover information

## Project Structure

```
.
├── backend/
│   ├── main.py              # FastAPI application
│   ├── mock_data.py         # Mock data generator
│   └── requirements.txt     # Python dependencies
│
└── frontend/
    ├── src/
    │   ├── App.jsx          # Main application component
    │   ├── main.jsx         # React entry point
    │   ├── components/      # React components
    │   ├── services/        # API service layer
    │   └── utils/           # Utility functions
    ├── package.json
    └── vite.config.js
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
- **Windows**: `venv\Scripts\activate`
- **macOS/Linux**: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the FastAPI server:
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --port 8000
```

The backend will be available at: `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The frontend will be available at: `http://localhost:5173`

## API Endpoints

- `GET /` - Root endpoint with API information
- `GET /api/sentiment/states` - Get sentiment data for all states
- `GET /api/sentiment/states/{state_code}` - Get detailed data for a specific state
- `GET /api/sentiment/summary` - Get aggregated statistics
- `POST /api/sentiment/regenerate` - Regenerate mock data

## Features

✅ **No database required** - All data in memory  
✅ **Quick setup** - Under 2 hours total  
✅ **Interactive map** - Hover to see state details  
✅ **Color-coded visualization** - Instant understanding of sentiment  
✅ **Realistic mock data** - Looks like real analysis  
✅ **Fully functional** - Can be demoed immediately  
✅ **Easy to extend** - Add real scraping later if needed

## Usage

1. Start the backend server (Terminal 1)
2. Start the frontend server (Terminal 2)
3. Open your browser to `http://localhost:5173`
4. Hover over states on the map to see sentiment details
5. View summary statistics at the top of the page

## Development

The application uses mock data generated on startup. To regenerate data with new random values, you can:

1. Call the `/api/sentiment/regenerate` endpoint
2. Or restart the backend server

## License

This project is for demonstration purposes.


