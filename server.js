const express = require('express');
const app = express();
const db = require('./database');

app.use(express.static('public'));
app.use(express.json());

// API: Teams
app.get('/api/teams', (req, res) => {
    db.all("SELECT * FROM Teams", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ teams: rows });
    });
});
app.post('/api/teams', (req, res) => {
    const { TeamName, Region, YearFounded } = req.body;
    db.run(`INSERT INTO Teams (TeamName, Region, YearFounded) VALUES (?, ?, ?)`, 
        [TeamName, Region, YearFounded], function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ TeamID: this.lastID });
    });
});

// API: Coaches
app.get('/api/coaches', (req, res) => {
    db.all("SELECT * FROM Coaches", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ coaches: rows });
    });
});
app.post('/api/coaches', (req, res) => {
    const { CoachName, Strategy, TeamID } = req.body;
    db.run(`INSERT INTO Coaches (CoachName, Strategy, TeamID) VALUES (?, ?, ?)`, 
        [CoachName, Strategy, TeamID], function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ CoachID: this.lastID });
    });
});

// API: Players
app.get('/api/players', (req, res) => {
    db.all(`SELECT p.*, t.TeamName FROM Players p LEFT JOIN Teams t ON p.TeamID = t.TeamID`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ players: rows });
    });
});
app.post('/api/players', (req, res) => {
    const { IGN, Role, TeamID } = req.body;
    db.run(`INSERT INTO Players (IGN, Role, TeamID) VALUES (?, ?, ?)`, 
        [IGN, Role, TeamID], function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ PlayerID: this.lastID });
    });
});

// API: Tournaments
app.get('/api/tournaments', (req, res) => {
    db.all("SELECT * FROM Tournaments", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ tournaments: rows });
    });
});
app.post('/api/tournaments', (req, res) => {
    const { TourneyName, PrizePool, Organizer } = req.body;
    db.run(`INSERT INTO Tournaments (TourneyName, PrizePool, Organizer) VALUES (?, ?, ?)`, 
        [TourneyName, PrizePool, Organizer], function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ TournamentID: this.lastID });
    });
});

// API: Registrations
app.get('/api/registrations', (req, res) => {
    const sql = `
        SELECT r.*, t.TeamName, tr.TourneyName 
        FROM Registrations r 
        JOIN Teams t ON r.TeamID = t.TeamID
        JOIN Tournaments tr ON r.TournamentID = tr.TournamentID
    `;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ registrations: rows });
    });
});
app.post('/api/registrations', (req, res) => {
    const { TeamID, TournamentID, FinalRank, Notes } = req.body;
    db.run(`INSERT INTO Registrations (TeamID, TournamentID, FinalRank, Notes) VALUES (?, ?, ?, ?)`, 
        [TeamID, TournamentID, FinalRank, Notes], function(err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ RegID: this.lastID });
    });
});


// API: DELETE endpoints
const deleteHandler = (table, idField) => (req, res) => {
    db.run(`DELETE FROM ${table} WHERE ${idField} = ?`, req.params.id, function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
};
app.delete('/api/teams/:id', deleteHandler('Teams', 'TeamID'));
app.delete('/api/coaches/:id', deleteHandler('Coaches', 'CoachID'));
app.delete('/api/players/:id', deleteHandler('Players', 'PlayerID'));
app.delete('/api/tournaments/:id', deleteHandler('Tournaments', 'TournamentID'));
app.delete('/api/registrations/:id', deleteHandler('Registrations', 'RegID'));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Esports Tracker is running on http://localhost:${PORT}`);
});
