from flask import Flask, jsonify, request
from flask_cors import CORS
import random
from computer import computer

print("yes it ran")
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
AIPlayer= None
AIPlayer2=None
hiderScore=0
seekerScore=0
# random.randint(a, b) # return random int [a, b]
# random.choice(my_list) # Random item from a list
# random.sample(my_list, k)  # choose k unique elements (no duplicates)
# random.choices(my_list, k=3, weights=[0.1, 0.2, 0.7]) # Random choices (with replacement and weights)

def randomize_cell_types(n):
    print("random")
    newCellTypes = []
    for i in range(n):
        newCellTypes.append(random.choice(cellTypes))

    return newCellTypes

def generate_world_matrix(cellTypes):
    # neutral: −1 1 1 1
    # hard: 1 1 −3 1
    # easy: 2 −1 2 2
    n = len(cellTypes)
    worldMatrix = [[0 for i in range(n)] for i in range(n)]
    # print(worldMatrix)
    for i in range(n):
        for j in range(n):
            if (cellTypes[i] == "easy"):
                if (i==j):
                    worldMatrix[i][j] = -1
                else:
                    worldMatrix[i][j] = 2

            elif (cellTypes[i] == "neutral"):
                if (i==j):
                    worldMatrix[i][j] = -1
                else:
                    worldMatrix[i][j] = 1

            elif (cellTypes[i] == "hard"):
                if (i==j):
                    worldMatrix[i][j] = -3
                else:
                    worldMatrix[i][j] = 1


    return worldMatrix

def get_probs(worldMatrix):
    n = len(worldMatrix)
    hiderProbs = [0 for i in range(n)]
    seekerProbs = [0 for i in range(n)]

    return hiderProbs, seekerProbs


@app.route('/get-initial-game-data', methods=['POST'])
def get_initial_game_data():
    # Apply LP and some stuff here then return the result
    global AIPlayer
    global AIPlayer2
    global gameConfig
    content = request.json
    gameConfig = content

    print("gameConfig received:", content)

    newCellTypes = randomize_cell_types(gameConfig["worldSize"])
    newWorldMatrix = generate_world_matrix(newCellTypes)
    newHiderProbs, newSeekerProbs = get_probs(newWorldMatrix)
    proximityScore=content.get("proximityScore")

    if proximityScore:
        print("proximity score")
        for i in range(len(newWorldMatrix)):
            for j in range(len(newWorldMatrix)):
                if abs(i-j)==1:
                    newWorldMatrix[i][j] *=0.5
                elif abs(i-j)==2:
                    newWorldMatrix[i][j] *=0.75

    print(newCellTypes)
    print(newWorldMatrix)

    if content["humanRole"]=="hider":
        AIPlayer=computer("seeker",newWorldMatrix)
        AIPlayer.convertMatrixToLp()
        newSeekerProbs=AIPlayer.probabilities.tolist()
        AIPlayer2=computer("hider",newWorldMatrix)
        AIPlayer2.convertMatrixToLp()
        newHiderProbs=AIPlayer2.probabilities.tolist()
    else:
        AIPlayer=computer("hider",newWorldMatrix)
        AIPlayer.convertMatrixToLp()
        newHiderProbs=AIPlayer.probabilities.tolist()
        AIPlayer2=computer("seeker",newWorldMatrix)
        AIPlayer2.convertMatrixToLp()
        newSeekerProbs=AIPlayer2.probabilities.tolist()
    
    print(newHiderProbs)
    print(newSeekerProbs)
    

    data = {
        # "cellTypes" : [cellTypes[1], cellTypes[0], cellTypes[2], cellTypes[0]],
        "cellTypes" : newCellTypes,
        # "worldMatrix" : [
        #                 [-1,  1,  1,  1],
        #                 [ 2, -1,  2,  2],
        #                 [ 1,  1, -3,  1],
        #                 [ 2,  2,  2, -1]
        #                 ],
        "worldMatrix" : newWorldMatrix,

        # "hiderProbs" : [0.1, 0.4, 0.3, 0.2],
        # "seekerProbs": [0.25, 0.45, 0.05, 0.25],
        "hiderProbs" : newHiderProbs,
        "seekerProbs": newSeekerProbs,
    }

    return jsonify(data)
    # return jsonify({"status": "success"})

@app.route('/update-scores', methods=['POST'])
def update_scores():
    global AIPlayer
    global hiderScore
    global seekerScore
    print("updating")
    content = request.json
    print("Data: ", content)
    thisRound={
        "hider":0,
        "seeker":0
    }
    AIPlayedCell=AIPlayer.play()
    thisRound[content["playerRole"]]=content["theChosenCell"]
    thisRound[content["computerRole"]]=AIPlayedCell
    print(thisRound)
    RoundScore = content["worldMatrix"][thisRound["hider"]-1][thisRound["seeker"]-1]

    hiderScore += RoundScore
    seekerScore -= RoundScore

    hiderWon = False

    if (RoundScore>0):
        hiderWon = True
    
    
    return jsonify({"status": "success"
                    ,"hiderScore":hiderScore
                    ,"seekerScore":seekerScore
                    ,"AIPlayedCell":AIPlayedCell
                    ,"hiderWon":hiderWon
                    })

if __name__ == '__main__':
    print("start")
    app.run(port=5000, debug=True)
    print("end")


@app.route('/game_reset', methods=['POST'])
def game_reset():
    pass