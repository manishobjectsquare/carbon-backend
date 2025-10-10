const pool = require("../config/db"); // your db connection file

exports.addEmissionEntry = async (req, res) => {
  try {
    const {
      project_id,
      facility_id,
      type,
      category,
      sub_category,
      unit,
      data_type,
      database_source,
      ef_value_kg,
    } = req.body;
    if (!project_id) {
      return res
        .status(200)
        .json({ status: false, message: "project_id is require" });
    }
    if (!facility_id) {
      return res
        .status(200)
        .json({ status: false, message: "facility_id is require" });
    }
    if (!type) {
      return res
        .status(200)
        .json({ status: false, message: "type is require" });
    }
    if (!sub_category) {
      return res
        .status(200)
        .json({ status: false, message: "sub_category is require" });
    }
    if (!unit) {
      return res
        .status(200)
        .json({ status: false, message: "unit is require" });
    }
    if (!data_type) {
      return res
        .status(200)
        .json({ status: false, message: "data_type is require" });
    }
    if (!database_source) {
      return res
        .status(200)
        .json({ status: false, message: "database_source is require" });
    }
    if (!ef_value_kg) {
      return res
        .status(200)
        .json({ status: false, message: "ef_value_kg is require" });
    }

    const result = await pool.query(
      `SELECT * FROM fn_create_emission_entry($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        project_id,
        facility_id,
        type,
        category,
        sub_category,
        unit,
        data_type,
        database_source,
        ef_value_kg,
      ]
    );
    console.log(result.rows);

    return res.json(result.rows[0].fn_create_emission_entry);
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

exports.getAllEmissionEntries = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM fn_get_all_emission_entries()`
    );
    return res.json({ status: true, data: result.rows });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

exports.getEmissionEntryById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM fn_get_emission_entry_by_id($1)`,
      [id]
    );
    return res.json({ status: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

exports.updateEmissionEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      project_id,
      facility_id,
      type,
      category,
      sub_category,
      unit,
      data_type,
      database_source,
      ef_value_kg,
    } = req.body;

    const result = await pool.query(
      `SELECT * FROM update_emission_entry($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        id,
        project_id,
        facility_id,
        type,
        category,
        sub_category,
        unit,
        data_type,
        database_source,
        ef_value_kg,
      ]
    );

    return res.json(result.rows[0].update_emission_entry);
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

exports.deleteEmissionEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`SELECT * FROM delete_emission_entry($1)`, [
      id,
    ]);
    return res.json(result.rows[0].delete_emission_entry);
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};
