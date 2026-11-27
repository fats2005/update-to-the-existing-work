const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'data.json');
const initial = { users: [], workers: [], bookings: [], messages: [], payments: [] };
function read(){ try { return JSON.parse(fs.readFileSync(file,'utf8')); } catch { return structuredClone(initial); } }
function write(data){ fs.writeFileSync(file, JSON.stringify(data,null,2)); }
module.exports = { read, write };
