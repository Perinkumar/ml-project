from flask import Flask, request, jsonify
from sklearn.linear_model import LinearRegression
import numpy as np

app = Flask(__name__)

# Train model (same as before)
X = np.array([[500], [800], [1000], [1200], [1500]])
y = np.array([30, 50, 60, 75, 90])

model = LinearRegression()
model.fit(X, y)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    area = data['area']

    prediction = model.predict([[area]])[0]

    return jsonify({'price': round(prediction, 2)})

if __name__ == '__main__':
    app.run(port=5000)