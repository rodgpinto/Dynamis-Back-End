const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const comercioRoutes = require('./src/routes/comercioRoutes');
const tiendaRoutes = require('./src/routes/tiendaRoutes');
const { validarBodyVacio } = require('./src/middlewares/validator');

const Comercio = require('./src/models/Comercio');
const Tienda = require('./src/models/Tienda');
app.set('views', path.join(__dirname, 'src/views'));
app.set('view engine', 'pug');

app.use(express.json());
app.use(validarBodyVacio);

app.use('/api/comercios', comercioRoutes);
app.use('/api/tiendas', tiendaRoutes);

app.get('/dashboard', (req, res) => {
    const listaDeComercios = Comercio.getAll();
    const listaDeTiendas = Tienda.getAll();

    const comerciosConSusTiendas = listaDeComercios.map(comercio => {
        return {
            ...comercio,
            tiendas: listaDeTiendas.filter(t => t.comercioId === comercio.id)
        };
    });
    
    res.render('index', { comercios: comerciosConSusTiendas });
});

app.get('/', (req, res) => {
    res.redirect('/dashboard');
});

app.listen(PORT, () => {
    console.log(`Servidor levantado en http://localhost:${PORT}/dashboard`);
});