const pool = require("../config/db");
const Joi = require("joi");

// Joi Schema
const organizationSchema = Joi.object({
  name: Joi.string().min(1).max(255).required().label("Name"),

  legal_name: Joi.string().min(1).max(255).required().label("Legal Name"),

  industry: Joi.string().min(2).max(100).required().label("Industry"),

  country: Joi.string().uppercase().required().label("Country  "),

  type: Joi.string()
    .valid("group", "subsidiary", "holding")
    .required()
    .label("Organization Type"),

  parent_org_id: Joi.string()
    .guid({ version: ["uuidv4"] })
    .allow(null)
    .label("Parent Organization ID"),

  registration_number: Joi.string()
    .min(3)
    .max(50)
    .required()
    .label("Registration Number"),
});

// Controller
exports.createOrganization = async (req, res) => {
  try {
    const { error, value } = organizationSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: false,
        message: `Validation Error: ${error.details[0].message}`,
        data: {},
      });
    }

    const {
      name,
      legal_name,
      industry,
      country,
      type,
      parent_org_id,
      registration_number,
    } = value;

    const query = {
      text: "SELECT add_organization($1, $2, $3, $4, $5, $6, $7)",
      values: [
        name,
        legal_name,
        industry,
        country,
        type,
        parent_org_id,
        registration_number,
      ],
    };

    const result = await pool.query(query);

    return res.status(201).json({
      status: true,
      message: " Organization created successfully",
      data: { org_id: result.rows[0].add_organization },
    });
  } catch (error) {
    console.error("Error creating organization:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};

exports.getOrganizationById = async (req, res) => {
  try {
    const { id } = req.params;

    const query = {
      text: "SELECT * FROM get_organization_by_id($1)",
      values: [id],
    };

    const result = await pool.query(query);

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: false,
        message: "Organization not found",
        data: {},
      });
    }

    return res.status(200).json({
      status: true,
      message: "Organization fetched successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching organization:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};

exports.getAllOrganizationsPaginated = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;

    const query = {
      text: "SELECT * FROM get_organizations_paginated($1, $2)",
      values: [limit, offset],
    };

    const result = await pool.query(query);

    return res.status(200).json({
      status: true,
      message: "Organizations fetched successfully",
      data: result.rows,
      pagination: {
        limit,
        offset,
        count: result.rows.length,
      },
    });
  } catch (error) {
    console.error("Error fetching organizations:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: [],
    });
  }
};

//  Update Organization
exports.updateOrganization = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      legal_name,
      industry,
      country,
      type,
      parent_org_id,
      registration_number,
    } = req.body;

    const query = {
      text: "SELECT update_organization($1, $2, $3, $4, $5, $6, $7, $8)",
      values: [
        id,
        name,
        legal_name,
        industry,
        country,
        type,
        parent_org_id,
        registration_number,
      ],
    };

    const result = await pool.query(query);

    console.log(result.rows[0].update_organization);

    return res.status(200).json({
      status: true,
      message: "Organization updated successfully",
      data: {},
    });
  } catch (error) {
    console.error("Error updating organization:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};

exports.deleteOrganization = async (req, res) => {
  try {
    const { id } = req.params;

    const query = {
      text: "SELECT delete_organization($1)",
      values: [id],
    };

    const result = await pool.query(query);

    return res.status(200).json({
      status: true,
      message: result.rows[0].delete_organization,
      data: {},
    });
  } catch (error) {
    console.error("Error deleting organization:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      data: {},
    });
  }
};
