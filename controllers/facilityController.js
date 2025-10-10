const pool = require("../config/db");
const Joi = require("joi");
const fs = require("fs");

// JOI Schema
const facilitySchema = Joi.object({
  org_id: Joi.string().required(),
  name: Joi.string().min(2).max(255).required(),
  type: Joi.string().allow(null, "").optional(),
  industry: Joi.string().allow(null, "").optional(),
  registration_number: Joi.string().allow(null, "").optional(),
  admin_name: Joi.string().allow(null, "").optional(),
  admin_email: Joi.string().email().allow(null, "").optional(),
  admin_phone: Joi.string().allow(null, "").optional(),
  address_line1: Joi.string().allow(null, "").optional(),
  city: Joi.string().allow(null, "").optional(),
  state: Joi.string().allow(null, "").optional(),
  country: Joi.string().allow(null, "").optional(),
  postal_code: Joi.string().allow(null, "").optional(),
  office_mail: Joi.string().email().allow(null, "").optional(),
  office_phone: Joi.string().allow(null, "").optional(),
  id_document: Joi.string().allow(null, "").optional(),
  tax_document: Joi.string().allow(null, "").optional(),
});

exports.createFacility = async (req, res) => {

  let { id_document, tax_document } = req.files;

  const { error, value } = facilitySchema.validate(req.body, {
    abortEarly: false,
  });

  if (error) {
    return res.status(400).json({
      status: false,
      message: "Validation failed",
      errors: error.details.map((e) => e.message),
      data: {},
    });
  }

  if (!id_document) {
    return res.status(400).json({
      status: false,
      message: "id_document file require",
      data: {},
    });
  }
  if (!tax_document) {
    return res.status(400).json({
      status: false,
      message: "tax_document file require",
      data: {},
    });
  }
  value.id_document = id_document[0].filename;
  value.tax_document = tax_document[0].filename;
   value.org_id =  Number(value.org_id);

  try {
    const result = await pool.query(
      `SELECT * FROM fn_create_facility(
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
        $11,$12,$13,$14,$15,$16,$17
      )`,
      [
        value.org_id,
        value.name,
        value.type,
        value.industry,
        value.registration_number,
        value.admin_name,
        value.admin_email,
        value.admin_phone,
        value.address_line1,
        value.city,
        value.state,
        value.country,
        value.postal_code,
        value.office_mail,
        value.office_phone,
        value.id_document,
        value.tax_document,
      ]
    );

    return res.status(201).json({
      status: true,
      message: "Facility created successfully",
      data: result.rows[0],
    });
  } catch (err) {
    return res
      .status(500)
      .json({ status: false, message: err.message, data: {} });
  }
};

exports.getFacilities = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM fn_get_all_facilities()`);

    return res.status(200).json({
      status: true,
      message: "Facilities fetched successfully",
      data: result.rows,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ status: false, message: err.message, data: {} });
  }
};

// GET Facility by ID
exports.getFacilityById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(`SELECT * FROM fn_get_facility_by_id($1)`, [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: false,
        message: "Facility not found",
        data: {},
      });
    }

    return res.status(200).json({
      status: true,
      message: "Facility fetched successfully",
      data: result.rows[0],
    });
  } catch (err) {
    return res
      .status(500)
      .json({ status: false, message: err.message, data: {} });
  }
};

// UPDATE Facility
// exports.updateFacility = async (req, res) => {
//   const { id } = req.params;
//   const { error, value } = facilitySchema.validate(req.body, {
//     abortEarly: false,
//   });

//   if (error) {
//     return res.status(400).json({
//       status: false,
//       message: "Validation failed",
//       errors: error.details.map((e) => e.message),
//       data: {},
//     });
//   }

//   try {
//     const result = await pool.query(
//       `SELECT * FROM update_facility(
//         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
//         $11,$12,$13,$14,$15,$16,$17,$18
//       )`,
//       [
//         id,
//         value.org_id,
//         value.name,
//         value.type,
//         value.industry,
//         value.registration_number,
//         value.admin_name,
//         value.admin_email,
//         value.admin_phone,
//         value.address_line1,
//         value.city,
//         value.state,
//         value.country,
//         value.postal_code,
//         value.office_mail,
//         value.office_phone,
//         value.id_document,
//         value.tax_document,
//       ]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({
//         status: false,
//         message: "Facility not found",
//         data: {},
//       });
//     }

//     return res.status(200).json({
//       status: true,
//       message: "Facility updated successfully",
//       data: result.rows[0],
//     });
//   } catch (err) {
//     return res
//       .status(500)
//       .json({ status: false, message: err.message, data: {} });
//   }
// };

exports.updateFacility = async (req, res) => {
  const { id } = req.params;

  let id_document_file = req.files?.id_document?.[0];
  let tax_document_file = req.files?.tax_document?.[0];

  const { error, value } = facilitySchema.validate(req.body, {
    abortEarly: false,
  });

  if (error) {
    return res.status(400).json({
      status: false,
      message: "Validation failed",
      errors: error.details.map((e) => e.message),
      data: {},
    });
  }

  try {
    const existingFacility = await pool.query(
      `SELECT id_document, tax_document FROM facilities WHERE facility_id = $1`,
      [id]
    );

    if (existingFacility.rows.length === 0) {
      return res.status(404).json({
        status: false,
        message: "Facility not found",
        data: {},
      });
    }

    const currentFacility = existingFacility.rows[0];

    value.id_document = id_document_file
      ? id_document_file.filename
      : currentFacility.id_document;

    value.tax_document = tax_document_file
      ? tax_document_file.filename
      : currentFacility.tax_document;

    if (id_document_file?.filename) {
      fs.unlink(
        `upload/facilitiesImg/${currentFacility.id_document}`,
        (err) => {
          if (err) {
            console.error("Failed to delete uploaded file:", err);
          } else {
            console.log("Uploaded file deleted:");
          }
        }
      );
    }
    if (tax_document?.filename) {
      fs.unlink(
        `upload/facilitiesImg/${currentFacility.tax_document}`,
        (err) => {
          if (err) {
            console.error("Failed to delete uploaded file:", err);
          } else {
            console.log("Uploaded file deleted:");
          }
        }
      );
    }

    const result = await pool.query(
      `SELECT * FROM fn_update_facility(
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
        $11,$12,$13,$14,$15,$16,$17,$18
      )`,
      [
        id,
        value.org_id,
        value.name,
        value.type,
        value.industry,
        value.registration_number,
        value.admin_name,
        value.admin_email,
        value.admin_phone,
        value.address_line1,
        value.city,
        value.state,
        value.country,
        value.postal_code,
        value.office_mail,
        value.office_phone,
        value.id_document,
        value.tax_document,
      ]
    );

    return res.status(200).json({
      status: true,
      message: "Facility updated successfully",
      data: result.rows[0],
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      status: false,
      message: err.message,
      data: {},
    });
  }
};

exports.deleteFacility = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(`SELECT delete_facility($1)`, [id]);
    const deleted = result.rows[0].delete_facility;

    if (!deleted) {
      return res.status(404).json({
        status: false,
        message: "Facility not found or already deleted",
        data: {},
      });
    }

    if (deleted?.id_document_file) {
      fs.unlink(`upload/facilitiesImg/${deleted.id_document}`, (err) => {
        if (err) {
          console.error("Failed to delete uploaded file:", err);
        } else {
          console.log("Uploaded file deleted:");
        }
      });
    }
    if (deleted?.tax_document) {
      fs.unlink(`upload/facilitiesImg/${deleted.tax_document}`, (err) => {
        if (err) {
          console.error("Failed to delete uploaded file:", err);
        } else {
          console.log("Uploaded file deleted:");
        }
      });
    }

    return res.status(200).json({
      status: true,
      message: "Facility deleted successfully",
      data: {},
    });
  } catch (err) {
    return res
      .status(500)
      .json({ status: false, message: err.message, data: {} });
  }
};
