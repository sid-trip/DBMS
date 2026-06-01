const fs = require('fs');
let htmlCode = fs.readFileSync('public/index.html', 'utf8');

// The JS parsing error happened because I was trying to inject template literals via script strings. I'll use simple string concats to avoid parsing issues in Node.

// Action headers
htmlCode = htmlCode.replace('<th>Year</th></tr></thead>', '<th>Year</th><th>Action</th></tr></thead>');
htmlCode = htmlCode.replace('<th>TeamID</th></tr></thead>', '<th>TeamID</th><th>Action</th></tr></thead>');
htmlCode = htmlCode.replace('<th>Team</th></tr></thead>', '<th>Team</th><th>Action</th></tr></thead>');
htmlCode = htmlCode.replace('<th>Organizer</th></tr></thead>', '<th>Organizer</th><th>Action</th></tr></thead>');
htmlCode = htmlCode.replace('<th>Notes</th></tr></thead>', '<th>Notes</th><th>Action</th></tr></thead>');

// Instead of regex on template literals, just replace the exact end of the row
htmlCode = htmlCode.replace('<td>${t.YearFounded}</td></tr>', '<td>${t.YearFounded}</td><td><button onclick="deleteRecord(\'teams\', ${t.TeamID})">Delete</button></td></tr>');
htmlCode = htmlCode.replace('<td>${c.TeamID}</td></tr>', '<td>${c.TeamID}</td><td><button onclick="deleteRecord(\'coaches\', ${c.CoachID})">Delete</button></td></tr>');
htmlCode = htmlCode.replace('<td>${p.TeamName}</td></tr>', '<td>${p.TeamName}</td><td><button onclick="deleteRecord(\'players\', ${p.PlayerID})">Delete</button></td></tr>');
htmlCode = htmlCode.replace('<td>${t.Organizer}</td></tr>', '<td>${t.Organizer}</td><td><button onclick="deleteRecord(\'tournaments\', ${t.TournamentID})">Delete</button></td></tr>');
htmlCode = htmlCode.replace("<td>${r.Notes||'-'}</td></tr>", "<td>${r.Notes||'-'}</td><td><button onclick=\"deleteRecord('registrations', ${r.RegID})\">Delete</button></td></tr>");

// Add deleteRecord function
if (!htmlCode.includes('async function deleteRecord')) {
    htmlCode = htmlCode.replace('async function postData', `
        async function deleteRecord(type, id) {
            if(!confirm("Are you sure you want to delete this record?")) return;
            const res = await fetch(\`/api/\${type}/\${id}\`, { method: 'DELETE' });
            if(!res.ok) {
                const err = await res.json();
                alert("Error: " + err.error);
            }
            fetchAll();
        }

        async function postData`);
    fs.writeFileSync('public/index.html', htmlCode);
}
console.log('Update Complete!');
