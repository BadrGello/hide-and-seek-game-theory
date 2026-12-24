# Hide and seek

You hide, the computer seeks, or the other way round. Each place is easy, neutral or hard to search, and that changes the points.

![The game](images/hide-and-seek.jpg)

## How the computer plays

It doesn't guess, and it doesn't cheat by looking. Before the game starts, it writes the points as a table and uses linear programming to find the best odds for each place. Then it picks at random with those odds. In the long run, there's no clever way to beat those odds.

The table under the board shows those odds: in this game, the seeker should check place 1 about 54% of the time.

- Play as the hider or the seeker, or watch the computer play itself
- Choose the number of places and rounds
- Optional scoring where the hider earns less when the seeker is close, on a line or on a grid

## Run it

You need Python and Node.js. Start both parts, each in its own terminal:

```bash
cd backend
pip install -r requirements.txt
python main.py
```

```bash
cd frontend/hide-seek-frontend
npm install
npm run dev
```

Then open http://localhost:5173.

## Made by

Badr Elsayed and Adham Anas, for an operations research course at Alexandria University.
