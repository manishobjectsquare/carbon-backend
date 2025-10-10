const pool = require("../config/db");
const Joi = require("joi");

const methodologySchema = Joi.object({
  name: Joi.string().required(),
  version: Joi.string().optional().allow(null, ""),
  description: Joi.string().optional().allow(null, ""),
  reference_url: Joi.string().uri().optional().allow(null, ""),
});

exports.createMethodology = async (req, res) => {
  try {
    const { error, value } = methodologySchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: false,
        message: `Validation Error: ${error.details[0].message}`,
        data: {},
      });
    }

    const { name, version, description, reference_url } = value;

    const query = {
      text: "SELECT fn_create_methodology($1, $2, $3, $4)",
      values: [name, version, description, reference_url],
    };

    const result = await pool.query(query);

    return res.status(201).json({
      status: true,
      message: "Methodology created successfully",
      data: { methodology_id: result.rows[0].create_methodology },
    });
  } catch (error) {
    console.error("Error creating methodology:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};

exports.getAllMethodologies = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM fn_get_all_methodologies()");
    return res.status(200).json({
      status: true,
      message: "Methodologies retrieved successfully",
      data: result.rows,
    });
  } catch (error) {
    console.error("Error getting methodologies:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: [],
    });
  }
};

exports.getMethodologyById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT * FROM fn_get_methodology_by_id($1)",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: false,
        message: "Methodology not found",
        data: {},
      });
    }

    return res.status(200).json({
      status: true,
      message: "Methodology retrieved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error getting methodology:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};

exports.updateMethodology = async (req, res) => {
  try {
    const { id } = req.params;

    const { error, value } = methodologySchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: false,
        message: `Validation Error: ${error.details[0].message}`,
        data: {},
      });
    }

    const { name, version, description, reference_url } = value;

    const query = {
      text: "SELECT fn_update_methodology($1, $2, $3, $4, $5)",
      values: [id, name, version, description, reference_url],
    };

    const result = await pool.query(query);

    return res.status(200).json({
      status: true,
      message: "Methodology updated successfully",
      data: {},
    });
  } catch (error) {
    console.error("Error updating methodology:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};

exports.deleteMethodology = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT fn_delete_methodology($1)", [id]);

    if (!result.rows[0].delete_methodology) {
      return res.status(404).json({
        status: false,
        message: "Methodology not found",
        data: {},
      });
    }

    return res.status(200).json({
      status: true,
      message: "Methodology deleted successfully",
      data: {},
    });
  } catch (error) {
    console.error("Error deleting methodology:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};
