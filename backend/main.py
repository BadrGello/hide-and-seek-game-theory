from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app) 

# Constants
cellTypes = ["easy", "neutral", "hard"]

# Global data
gameConfig = {
    "gameMode" : None,
    "humanRole" : None,
    "worldSize" : None,
}

@app.route('/get-initial-game-data', methods=['POST'])
def get_initial_game_data():
    # Apply LP and some stuff here then return the result

    global gameConfig
    content = request.json
    gameConfig = content
    print("Scores received:", content)

    data = {
        "cellTypes" : [cellTypes[1], cellTypes[0], cellTypes[2], cellTypes[0]],
        "worldMatrix" : [
                        [-1,  1,  1,  1],
                        [ 2, -1,  2,  2],
                        [ 1,  1, -3,  1],
                        [ 2,  2,  2, -1]
                        ],

        "hiderProbs" : [0.1, 0.4, 0.3, 0.2],
        "seekerProbs": [0.25, 0.45, 0.05, 0.25],
        
    }

    return jsonify(data)
    # return jsonify({"status": "success"})

@app.route('/update-scores', methods=['POST'])
def update_scores():
    content = request.json
    print("Data: ", content)
    return jsonify({"status": "success"})

if __name__ == '__main__':
    app.run(port=5000, debug=True)
