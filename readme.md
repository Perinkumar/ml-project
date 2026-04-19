# House Price Prediction (Node.js + Flask)

## What it does

A simple web app that predicts house price from area using a linear regression model.

## Tech stack

* Node.js (Express)
* Python (Flask)
* scikit-learn

## How to run locally

1. Start ML API:

   ```bash
   python app.py
   ```
2. Start Node server:

   ```bash
   node server.js
   ```
3. Open: http://localhost:3000

## API

POST /predict
Body:

```json
{ "area": 1000 }
```

## Project structure

* app.py (Flask API)
* server.js (Node backend)
* index.html (UI)

## Future improvements

* Multiple features (beds, location)
* Better UI
* Deploy online
