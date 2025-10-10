let createOrganizations = `CREATE TABLE organizations (
  org_id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  legal_name TEXT,
  industry TEXT,
  country TEXT,
  type TEXT CHECK (type IN ('group', 'subsidiary', 'holding')),
  parent_org_id INT REFERENCES organizations(org_id) ON DELETE SET NULL,
  registration_number TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
`;

// let facilities = `CREATE TABLE facilities (
//   facility_id SERIAL PRIMARY KEY,
//   org_id INT NOT NULL REFERENCES organizations(org_id) ON DELETE CASCADE,
//   name TEXT NOT NULL,
//   gst_number TEXT,
//   address_line1 TEXT,
//   address_line2 TEXT,
//   city TEXT,
//   state TEXT,
//   country TEXT,
//   postal_code TEXT,
//   timezone TEXT,
//   latitude DECIMAL(10, 6),
//   longitude DECIMAL(10, 6),
//   created_at TIMESTAMP DEFAULT NOW(),
//   updated_at TIMESTAMP DEFAULT NOW()
// );
// `;

let facilities = `CREATE TABLE facilities (
  facility_id SERIAL PRIMARY KEY,
  org_id INT NOT NULL REFERENCES organizations(org_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT,
  industry TEXT,
  registration_number TEXT,
  admin_name TEXT,
  admin_email TEXT,
  admin_phone TEXT,
  address_line1 TEXT,
  city TEXT,
  state TEXT,
  country TEXT,
  postal_code TEXT,
  office_mail TEXT,
  office_phone TEXT,
  id_document TEXT,
  tax_document TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
)`;

// plpgsql

let projectold = `
CREATE TABLE projects (
    project_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),  -- or use uuid_generate_v4() depending on your setup

    org_id UUID NOT NULL,  -- FK to organizations table
    facility_id UUID,      -- optional FK to facilities table

    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    description TEXT,

    organizational_boundary_type TEXT CHECK (
        organizational_boundary_type IN ('operational control', 'financial control', 'equity share')
    ) NOT NULL,

    operational_boundary JSONB,  -- can be TEXT if JSON is not needed

    methodology_id UUID NOT NULL,  -- FK to methodologies table

    reporting_period_start DATE NOT NULL,
    reporting_period_end DATE NOT NULL,

    baseline_period_start DATE,
    baseline_period_end DATE,

    currency TEXT NOT NULL,

    status TEXT CHECK (
        status IN ('draft', 'submitted', 'approved', 'verified')
    ) DEFAULT 'draft',

    created_by UUID NOT NULL,  -- FK to users table
    approved_by UUID,          -- FK to users table
    approved_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

let methodology = `CREATE TABLE methodologies (
    methodology_id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    version TEXT,
    description TEXT,
    reference_url TEXT,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);`;


let projectSchema=`CREATE TABLE projects (
    project_id SERIAL PRIMARY KEY,  -- auto-incrementing integer ID

    org_id INTEGER NOT NULL,  -- FK to organizations table
    facility_id INTEGER,      -- optional FK to facilities table

    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    description TEXT,

    organizational_boundary_type TEXT CHECK (
        organizational_boundary_type IN ('operational control', 'financial control', 'equity share')
    ) NOT NULL,

    operational_boundary JSONB,  -- or TEXT if preferred

    methodology_id INTEGER NOT NULL,  -- FK to methodologies table

    reporting_period_start DATE NOT NULL,
    reporting_period_end DATE NOT NULL,

    baseline_period_start DATE,
    baseline_period_end DATE,

    currency TEXT NOT NULL,

    status TEXT CHECK (
        status IN ('draft', 'submitted', 'approved', 'verified')
    ) DEFAULT 'draft',

    created_by INTEGER NOT NULL,  -- FK to users table
    approved_by INTEGER,          -- FK to users table
    approved_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`



CREATE TABLE projects (
    project_id SERIAL PRIMARY KEY,

 
    industry VARCHAR(100),
    organization_name VARCHAR(255),
    org_id INTEGER NOT NULL,   
    facility_id INTEGER,   
    facility_name VARCHAR(255),
    facility_id VARCHAR(100),
 
    responsible_party VARCHAR(255),
    intended_user VARCHAR(255),
    intended_use_of_inventory TEXT,
    organizational_boundary VARCHAR(50),  -- (Operational Control, Financial Control, Equity Share)

 
    reporting_protocol VARCHAR(100),
    base_year VARCHAR(10),
    reporting_period_from DATE,
    reporting_period_to DATE,
    access_given_to_users TEXT,  -- Comma-separated list of emails or names


    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



CREATE TABLE emission_entries  (
    id SERIAL PRIMARY KEY,
    project_id INTEGER,
    facility_id INTEGER,
    type VARCHAR(100) 
    category VARCHAR(100) 
    sub_category VARCHAR(100) 
    unit VARCHAR(50),
    data_type VARCHAR(50),
    database_source VARCHAR(255),
    ef_value_kg NUMERIC
); 