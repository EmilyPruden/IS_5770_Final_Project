const postgres = require("./app-data-source")
const mongoose = require("mongoose");
const mongoosePromise = mongoose.connect(process.env.MONGOOSE_DB);

async function runServer(app, PORT = 3000) {
  const postgresPromise = postgres.initialize();
  await Promise.all([postgresPromise, mongoosePromise])
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = {runServer,mongoosePromise}