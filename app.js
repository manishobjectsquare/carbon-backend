const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
// app.use(express.json());

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

const organizationRoutes = require("./routes/organizationRoutes");
const facilityRoutes = require("./routes/facilityRoutes");
const methodologyRoutes = require("./routes/methodologyRoutes");
const projectRoutes = require("./routes/projectRoutes");
const emissionRoutes = require("./routes/emissionRoutes");

app.use("/api/admin/organization", organizationRoutes);
app.use("/api/admin/facilities", facilityRoutes);
app.use("/api/admin/methodology", methodologyRoutes);
app.use("/api/admin/project", projectRoutes);
app.use("/api/admin/emission", emissionRoutes);

app.get("/", (ereq, res) => {
  res.send("server run");
});

module.exports = app;
