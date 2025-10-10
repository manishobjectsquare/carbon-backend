const pool = require("../config/db");
const Joi = require("joi");

// const projectSchema = Joi.object({
//   project: Joi.string().optional().allow(null, ""),
//   project_des: Joi.string().optional().allow(null, ""),
//   industry: Joi.string().optional().allow(null, ""),
//   organization_name: Joi.string().optional().allow(null, ""),
//   organization: Joi.string().required(),
//   facility_name: Joi.string().optional().allow(null, ""),
//   facility_id: Joi.string().optional(),
//   //   facility_code: Joi.string().optional().allow(null, ""),
//   responsible_party: Joi.string().optional().allow(null, ""),
//   intended_user: Joi.string().optional().allow(null, ""),
//   intended_use_of_inventory: Joi.string().optional().allow(null, ""),
//   organizational_boundary: Joi.string().optional().allow(null, ""),
//   organizational_boundary_type: Joi.string().optional().allow(null, ""),
//   reporting_protocol: Joi.string().optional().allow(null, ""),
//   base_year: Joi.string().optional().allow(null, ""),
//   reporting_period_from: Joi.date().optional().allow(null),
//   reporting_period_to: Joi.date().optional().allow(null),
//   access_given_to_users: Joi.string().optional().allow(null, ""),
//   created_by: Joi.string().optional().default("custom"),
// });

// exports.createProject = async (req, res) => {
//   try {
//     const { error, value } = projectSchema.validate(req.body, {
//       abortEarly: false,
//     });
//     if (error) {
//       return res.status(400).json({
//         status: false,
//         message: "Validation Error",
//         errors: error.details.map((e) => e.message),
//         data: {},
//       });
//     }

//     let {
//       project,
//       project_des,
//       industry,
//       organization_name,
//       organization,
//       facility_id,
//       responsible_party,
//       intended_user,
//       intended_use_of_inventory,
//       organizational_boundary,
//       organizational_boundary_type,
//       reporting_protocol,
//       base_year,
//       reporting_period_from,
//       reporting_period_to,
//       access_given_to_users,
//       created_by,
//     } = value;

//     organization = Number(organization);

//     let facility_name = facility_id;
//     let facility_code = facility_id;
//     // console.log([
//     //   industry,
//     //   organization_name,
//     //   organization,
//     //   facility_name,
//     //   facility_id,
//     //   facility_code,
//     //   responsible_party,
//     //   intended_user,
//     //   intended_use_of_inventory,
//     //   organizational_boundary,
//     //   organizational_boundary_type,
//     //   reporting_protocol,
//     //   base_year,
//     //   reporting_period_from,
//     //   reporting_period_to,
//     //   access_given_to_users,
//     //   created_by,
//     // ]);
//     const result = await pool.query(
//       `SELECT * FROM fn_create_project(
//         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19
//       )`,
//       [
//         industry,
//         organization_name,
//         organization,
//         facility_name,
//         facility_id,
//         facility_code,
//         responsible_party,
//         intended_user,
//         intended_use_of_inventory,
//         organizational_boundary,
//         organizational_boundary_type,
//         reporting_protocol,
//         base_year,
//         reporting_period_from,
//         reporting_period_to,
//         access_given_to_users,
//         created_by,
//         project,
//         project_des,
//       ]
//     );

//     return res.status(201).json({
//       status: true,
//       message: "Project created successfully",
//       data: result.rows[0],
//     });
//   } catch (error) {
//     console.error("Create Project Error:", error);
//     return res
//       .status(500)
//       .json({ status: false, message: "Internal Server Error", data: {} });
//   }
// };

// exports.createProject = async (req, res) => {
//   try {
//     // const { error, value } = projectSchema.validate(req.body, {
//     //   abortEarly: false,
//     // });
//     // if (error) {
//     //   return res.status(400).json({
//     //     status: false,
//     //     message: "Validation Error",
//     //     errors: error.details.map((e) => e.message),
//     //     data: {},
//     //   });
//     // }

//     let {
//       project,
//       project_des,
//       industry,
//       organization_name,
//       organization,
//       facility_id,
//       responsible_party,
//       intended_user,
//       intended_use_of_inventory,
//       organizational_boundary,
//       organizational_boundary_type,
//       reporting_protocol,
//       base_year,
//       reporting_period_from,
//       reporting_period_to,
//       access_given_to_users,
//       created_by,
//     } = req.body;

//     //     const results = await pool.query(`
//     //   SELECT column_name, data_type, is_nullable
//     //   FROM information_schema.columns
//     //   WHERE table_name = 'projects';
//     // `);
//     // console.log();
//     // return res.send(results.rows);
//     // Cast organization to number (integer)
//     organization = Number(organization);

//     // If facility_name is intended to be a string name, you should get it separately
//     // For now, assigning facility_id as facility_name (verify this is intended)
//     let facility_name = facility_id;
//     console.log(typeof facility_id);
//     // Make sure facility_code is integer
//     // Assuming facility_id is string but numeric - convert to integer
//     let facility_code = parseInt(facility_id, 10);
//     // let facility_code = parseInt(facility_id, 10);

//     // Call the PostgreSQL function
//     const result = await pool.query(
//       `SELECT * FROM fn_create_project(
//         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18
//       )`,
//       [
//         industry,
//         organization_name,
//         organization,
//         facility_name,
//         facility_id,
//         facility_code,
//         responsible_party,
//         intended_user,
//         intended_use_of_inventory,
//         organizational_boundary,
//         organizational_boundary_type,
//         reporting_protocol,
//         base_year,
//         reporting_period_from,
//         reporting_period_to,
//         access_given_to_users,
//         created_by,
//       ]
//     );

//     return res.status(201).json({
//       status: true,
//       message: "Project created successfully",
//       data: result.rows[0],
//     });
//   } catch (error) {
//     console.error("Create Project Error:", error);
//     return res.status(500).json({
//       status: false,
//       message: "Internal Server Error",
//       data: {},
//     });
//   }
// };

// exports.createProject = async (req, res) => {
//   try {
//     const industry = "Energy";
//     const organization_name = "Vedanta Limited";
//     const organization = 2;
//     const facility_name = "Smelter Plant - Jharsuguda";
//     const facility_id = 3;
//     const facility_code = "FAC-JHR-001";
//     const responsible_party = "Rohit Verma";
//     const intended_user = "Internal Sustainability Team";
//     const intended_use_of_inventory =
//       "Annual GHG Emission Inventory for regulatory compliance";
//     const organizational_boundary = "Scope 1 and Scope 2 emissions";
//     const organizational_boundary_type = "Equity Share";
//     const reporting_protocol = "GHG Protocol - Corporate Standard";
//     const base_year = "2024";
//     const reporting_period_from = "2024-04-01";
//     const reporting_period_to = "2025-03-31";
//     const access_given_to_users = "rohit@example.com,meera@example.com";
//     const created_by = "admin_user";
//     const project = "New Carbon Project";
//     const project_des = "Description for new project";

//     const result = await pool.query(
//       `SELECT * FROM fn_create_project(
//         $1::varchar, $2::varchar, $3::integer, $4::varchar, $5::integer,
//         $6::varchar, $7::varchar, $8::varchar, $9::text, $10::text,
//         $11::varchar, $12::varchar, $13::varchar, $14::date, $15::date,
//         $16::text, $17::varchar, $18::varchar, $19::text
//       )`,
//       [
//         industry,
//         organization_name,
//         organization,
//         facility_name,
//         facility_id,
//         facility_code,
//         responsible_party,
//         intended_user,
//         intended_use_of_inventory,
//         organizational_boundary,
//         organizational_boundary_type,
//         reporting_protocol,
//         base_year,
//         reporting_period_from,
//         reporting_period_to,
//         access_given_to_users,
//         created_by,
//         project,
//         project_des,
//       ]
//     );

//     res.status(201).json({
//       status: true,
//       message: "Static project created successfully",
//       data: result.rows[0],
//     });
//   } catch (error) {
//     console.error("Create Project Error:", error);
//     res.status(500).json({
//       status: false,
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };

const projectSchema = Joi.object({
  project: Joi.string().optional().allow(null, ""),
  project_des: Joi.string().optional().allow(null, ""),
  industry: Joi.string().optional().allow(null, ""),
  organization_name: Joi.string().optional().allow(null, ""),
  organization: Joi.string().required(),
  facility_name: Joi.string().optional().allow(null, ""),
  facility_id: Joi.string().optional(),
  responsible_party: Joi.string().optional().allow(null, ""),
  intended_user: Joi.string().optional().allow(null, ""),
  intended_use_of_inventory: Joi.string().optional().allow(null, ""),
  organizational_boundary: Joi.string().optional().allow(null, ""),
  organizational_boundary_type: Joi.string().optional().allow(null, ""),
  reporting_protocol: Joi.string().optional().allow(null, ""),
  base_year: Joi.string().optional().allow(null, ""),
  reporting_period_from: Joi.date().optional().allow(null),
  reporting_period_to: Joi.date().optional().allow(null),
  access_given_to_users: Joi.string().optional().allow(null, ""),
  created_by: Joi.string().optional().default("custom"),
});
exports.createProject = async (req, res) => {
  try {
    const {
      industry,
      organization_name,
      organization,
      facility_name,
      facility_id,
      facility_code,
      responsible_party,
      intended_user,
      intended_use_of_inventory,
      organizational_boundary,
      organizational_boundary_type,
      reporting_protocol,
      base_year,
      reporting_period_from,
      reporting_period_to,
      access_given_to_users,
      created_by,
      project,
      project_des,
    } = req.body;

    // Input validation (basic)
    if (!industry || !organization || !facility_id) {
      return res.status(400).json({
        status: false,
        message: "Required fields missing",
      });
    }

    const result = await pool.query(
      `SELECT * FROM fn_create_project(
        $1::varchar, $2::varchar, $3::integer, $4::varchar, $5::integer,
        $6::varchar, $7::varchar, $8::varchar, $9::text, $10::text,
        $11::varchar, $12::varchar, $13::varchar, $14::date, $15::date,
        $16::text, $17::varchar, $18::varchar, $19::text
      )`,
      [
        industry,
        organization_name,
        Number(organization),
        facility_name,
        Number(facility_id),
        String(facility_code),
        responsible_party,
        intended_user,
        intended_use_of_inventory,
        organizational_boundary,
        organizational_boundary_type,
        reporting_protocol,
        base_year,
        reporting_period_from,
        reporting_period_to,
        access_given_to_users,
        created_by,
        project,
        project_des,
      ]
    );

    res.status(201).json({
      status: true,
      message: "Project created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Create Project Error:", error.message);
    res.status(500).json({
      status: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`SELECT * FROM fn_get_project_by_id($1)`, [
      id,
    ]);

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ status: false, message: "Project not found", data: {} });
    }

    return res.status(200).json({
      status: true,
      message: "Project fetched successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Get Project Error:", error);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error", data: {} });
  }
};

exports.getAllProjects = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM fn_get_all_projects()`);

    return res.status(200).json({
      status: true,
      message: "Projects fetched successfully",
      data: result.rows,
    });
  } catch (error) {
    console.error("Get All Projects Error:", error);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error", data: {} });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { error, value } = projectSchema.validate(req.body, {
      abortEarly: false,
    });

    if (error) {
      return res.status(400).json({
        status: false,
        message: "Validation Error",
        errors: error.details.map((e) => e.message),
        data: {},
      });
    }

    const {
      industry,
      organization_name,
      org_id,
      facility_name,
      facility_id,
      facility_code,
      responsible_party,
      intended_user,
      intended_use_of_inventory,
      organizational_boundary,
      organizational_boundary_type,
      reporting_protocol,
      base_year,
      reporting_period_from,
      reporting_period_to,
      access_given_to_users,
    } = value;

    const result = await pool.query(
      `SELECT * FROM fn_update_project(
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17
      )`,
      [
        id,
        industry,
        organization_name,
        org_id,
        facility_name,
        facility_id,
        facility_code,
        responsible_party,
        intended_user,
        intended_use_of_inventory,
        organizational_boundary,
        organizational_boundary_type,
        reporting_protocol,
        base_year,
        reporting_period_from,
        reporting_period_to,
        access_given_to_users,
      ]
    );

    return res.status(200).json({
      status: true,
      message: "Project updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Update Project Error:", error);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error", data: {} });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`SELECT fn_delete_project($1)`, [id]);

    return res.status(200).json({
      status: true,
      message: "Project deleted successfully",
      data: {},
    });
  } catch (error) {
    console.error("Delete Project Error:", error);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error", data: {} });
  }
};

exports.changeProjectStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { project_status } = req.body;

    const result = await pool.query(
      `SELECT * FROM fn_change_project_status($1, $2)`,
      [id, project_status]
    );

    return res.status(200).json({
      status: true,
      message: "Project status updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Change Project Status Error:", error);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error", data: {} });
  }
};

// ✅ Change Workflow Status (draft/submitted/approved/verified)
exports.changeWorkflowStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status: workflow_status } = req.body;

    const result = await pool.query(
      `SELECT * FROM fn_change_workflow_status($1, $2)`,
      [id, workflow_status]
    );

    return res.status(200).json({
      status: true,
      message: "Workflow status updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Change Workflow Status Error:", error);
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error", data: {} });
  }
};
