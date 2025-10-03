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

let facilities = `CREATE TABLE facilities (
  facility_id SERIAL PRIMARY KEY,
  org_id INT NOT NULL REFERENCES organizations(org_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  gst_number TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  state TEXT,
  country TEXT,
  postal_code TEXT,
  timezone TEXT,
  latitude DECIMAL(10, 6),
  longitude DECIMAL(10, 6),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
`;
