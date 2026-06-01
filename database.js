const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Using SQLite for a basic, zero-config setup that meets standard SQL relational requirements
const dbPath = path.resolve(__dirname, 'esports.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // TEAMS
    db.run(`CREATE TABLE IF NOT EXISTS Teams (
        TeamID INTEGER PRIMARY KEY AUTOINCREMENT,
        TeamName TEXT NOT NULL,
        Region TEXT,
        YearFounded INTEGER
    )`);

    // COACHES (1:1 with Teams)
    db.run(`CREATE TABLE IF NOT EXISTS Coaches (
        CoachID INTEGER PRIMARY KEY AUTOINCREMENT,
        CoachName TEXT NOT NULL,
        Strategy TEXT,
        TeamID INTEGER UNIQUE,
        FOREIGN KEY (TeamID) REFERENCES Teams(TeamID)
    )`);

    // PLAYERS (1:N with Teams)
    db.run(`CREATE TABLE IF NOT EXISTS Players (
        PlayerID INTEGER PRIMARY KEY AUTOINCREMENT,
        IGN TEXT NOT NULL,
        Role TEXT,
        TeamID INTEGER NOT NULL,
        FOREIGN KEY (TeamID) REFERENCES Teams(TeamID)
    )`);

    // TOURNAMENTS
    db.run(`CREATE TABLE IF NOT EXISTS Tournaments (
        TournamentID INTEGER PRIMARY KEY AUTOINCREMENT,
        TourneyName TEXT NOT NULL,
        PrizePool DECIMAL(10, 2),
        Organizer TEXT
    )`);

    // REGISTRATIONS (N:M Junction Table between Teams and Tournaments)
    db.run(`CREATE TABLE IF NOT EXISTS Registrations (
        RegID INTEGER PRIMARY KEY AUTOINCREMENT,
        TeamID INTEGER NOT NULL,
        TournamentID INTEGER NOT NULL,
        FinalRank INTEGER,
        Notes TEXT,
        FOREIGN KEY (TeamID) REFERENCES Teams(TeamID),
        FOREIGN KEY (TournamentID) REFERENCES Tournaments(TournamentID)
    )`);
});

module.exports = db;
