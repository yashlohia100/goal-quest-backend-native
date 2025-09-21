import app from './src/app.js';
import { connectToMongoDB } from './src/config/db.js';

connectToMongoDB();

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}...`);
});
