const db = require('../config/db');
// Obtener todos los productos
const getProductos = (req, res) => {
    const query = 'SELECT * FROM productos';
    db.query(query, (error, results) => {
        if (error) {
            console.error('Error al obtener los productos:', error);
            res.status(500).json({ error: 'Error al obtener los productos' });
        } 
        res.json(results);
        
    });

}

module.exports = {
    getProductos,
}