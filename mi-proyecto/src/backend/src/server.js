require('dotenv').config();
import { listen } from './app';
const PORT = 3000;

listen(PORT, () => {
    console.log(`Servidor backend escuchando en el puerto ${PORT}`);
});