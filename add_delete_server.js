const fs = require('fs');
let serverCode = fs.readFileSync('server.js', 'utf8');

if (!serverCode.includes('app.delete')) {
    const deleteHandlers = `
// API: DELETE endpoints
const deleteHandler = (table, idField) => (req, res) => {
    db.run(\`DELETE FROM \${table} WHERE \${idField} = ?\`, req.params.id, function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
};
app.delete('/api/teams/:id', deleteHandler('Teams', 'TeamID'));
app.delete('/api/coaches/:id', deleteHandler('Coaches', 'CoachID'));
app.delete('/api/players/:id', deleteHandler('Players', 'PlayerID'));
app.delete('/api/tournaments/:id', deleteHandler('Tournaments', 'TournamentID'));
app.delete('/api/registrations/:id', deleteHandler('Registrations', 'RegID'));

const PORT =`;
    serverCode = serverCode.replace('const PORT =', deleteHandlers);
    fs.writeFileSync('server.js', serverCode);
    console.log('Server updated!');
}
