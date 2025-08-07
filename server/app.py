from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json
    preferences = data.get('preferences', '').lower()

    if 'baby' in preferences:
        return jsonify({'tips': ['Diapers - Aisle 4', 'Wipes - Aisle 5']})
    elif 'grocery' in preferences:
        return jsonify({'tips': ['Fresh fruits - Aisle 2', 'Dairy - Aisle 6']})
    else:
        return jsonify({'tips': ['Use scan & go for faster checkout', 'Explore weekly deals!']})

if __name__ == '__main__':
    app.run(debug=True)
