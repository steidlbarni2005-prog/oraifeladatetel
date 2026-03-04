const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'suloskaja',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

//!SQL Queries
async function selectall() {
    const query = 'SELECT * FROM exampletable;';
    const [rows] = await pool.execute(query);
    return rows;
}
async function selectkajak() {
    const query = 'SELECT * FROM kaja;';
    const [rows] = await pool.execute(query);
    return rows;
}
async function feltoltkaja(nev, ar, finomsag, lejaratidatum, mennyiseg) {
    const query = 'INSERT INTO kaja (nev, ar, finomsag, lejarat, mennyiseg) VALUES (?, ?, ?, ?, ?);';
    const [rows] = await pool.execute(query, [nev, ar, finomsag, lejaratidatum, mennyiseg]);
    return rows;
}

//!Export
module.exports = {
    selectall,
    selectkajak,
    feltoltkaja
};
