require("dotenv").config();
require("./config/db");
const app = require("./app");

const PORT = process.env.PORT || 7003;

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
