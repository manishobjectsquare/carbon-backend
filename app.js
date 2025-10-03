const express = require("express");
const app = express();

app.use(express.json());

const organizationRoutes = require("./routes/organizationRoutes");
const facilityRoutes = require("./routes/facilityRoutes");

app.use("/api/admin/organization", organizationRoutes);
app.use("/api/admin/facilities", facilityRoutes);

app.get("/", (ereq, res) => {
  res.send("server run");
});

module.exports = app;
