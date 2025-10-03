const pool = require("../config/db");
const Joi = require("joi");

const facilitySchema = Joi.object({
  org_id: Joi.number().integer().required(),
  name: Joi.string().min(2).max(255).required(),
  gst_number: Joi.string().allow(null, "").optional(),
  address_line1: Joi.string().allow(null, "").optional(),
  address_line2: Joi.string().allow(null, "").optional(),
  city: Joi.string().allow(null, "").optional(),
  state: Joi.string().allow(null, "").optional(),
  country: Joi.string().allow(null, "").optional(),
  postal_code: Joi.string().allow(null, "").optional(),
  timezone: Joi.string().allow(null, "").optional(),
  latitude: Joi.number().precision(6).allow(null).optional(),
  longitude: Joi.number().precision(6).allow(null).optional(),
});

exports.createFacility = async (req, res) => {
  const { error, value } = facilitySchema.validate(req.body, {
    abortEarly: false,
  });

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((e) => e.message),
      data: {},
    });
  }

  const {
    org_id,
    name,
    gst_number,
    address_line1,
    address_line2,
    city,
    state,
    country,
    postal_code,
    timezone,
    latitude,
    longitude,
  } = value;
  //   console.log(
  //     org_id,
  //     name,
  //     gst_number,
  //     address_line1,
  //     address_line2,
  //     city,
  //     state,
  //     country,
  //     postal_code,
  //     timezone,
  //     latitude,
  //     longitude
  //   );

  try {
    const result = await pool.query(
      `SELECT * FROM create_facility(
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10,
        $11, $12
      )`,
      [
        org_id,
        name,
        gst_number,
        address_line1,
        address_line2,
        city,
        state,
        country,
        postal_code,
        timezone,
        latitude,
        longitude,
      ]
    );

    res.status(201).json({
      facility_id: result.rows[0].facility_id,
      message: "add facilities successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFacilityById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(`SELECT * FROM get_facility_by_id($1)`, [
      id,
    ]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Facility not found" });

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFacilities = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    org_id = null,
    name = null,
    city = null,
  } = req.query;

  try {
    const result = await pool.query(
      `SELECT * FROM get_facilities_paginated($1, $2, $3, $4, $5)`,
      [
        parseInt(page),
        parseInt(limit),
        org_id ? parseInt(org_id) : null,
        name,
        city,
      ]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateFacility = async (req, res) => {
  const { id } = req.params;
  const {
    org_id,
    name,
    gst_number,
    address_line1,
    address_line2,
    city,
    state,
    country,
    postal_code,
    timezone,
    latitude,
    longitude,
  } = req.body;

  try {
    await pool.query(
      `SELECT update_facility(
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10,
        $11, $12
      )`,
      [
        id,
        org_id,
        name,
        gst_number,
        address_line1,
        address_line2,
        city,
        state,
        country,
        postal_code,
        timezone,
        latitude,
        longitude,
      ]
    );

    res.json({ message: "Facility updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteFacility = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(`SELECT delete_facility($1)`, [id]);
    res.json({ message: "Facility deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
