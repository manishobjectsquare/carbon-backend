CREATE OR REPLACE FUNCTION create_facility(
    _org_id INT,
    _name TEXT,
    _gst_number TEXT DEFAULT NULL,
    _address_line1 TEXT DEFAULT NULL,
    _address_line2 TEXT DEFAULT NULL,
    _city TEXT DEFAULT NULL,
    _state TEXT DEFAULT NULL,
    _country TEXT DEFAULT NULL,
    _postal_code TEXT DEFAULT NULL,
    _timezone TEXT DEFAULT NULL,
    _latitude DECIMAL DEFAULT NULL,
    _longitude DECIMAL DEFAULT NULL
) RETURNS TABLE(facility_id INT) AS $$
BEGIN
    INSERT INTO facilities (
        org_id, name, gst_number, address_line1, address_line2,
        city, state, country, postal_code, timezone,
        latitude, longitude
    ) VALUES (
        _org_id, _name, _gst_number, _address_line1, _address_line2,
        _city, _state, _country, _postal_code, _timezone,
        _latitude, _longitude
    )
    RETURNING facilities.facility_id;
END;
$$ LANGUAGE plpgsql;


CREATE OR REPLACE FUNCTION get_facility_by_id(_facility_id INT)
RETURNS TABLE (
    facility_id INT,
    org_id INT,
    name TEXT,
    gst_number TEXT,
    address_line1 TEXT,
    address_line2 TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    postal_code TEXT,
    timezone TEXT,
    latitude DECIMAL,
    longitude DECIMAL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
) AS $$
BEGIN
    RETURN QUERY
    SELECT *
    FROM facilities
    WHERE facility_id = _facility_id;
END;
$$ LANGUAGE plpgsql;


CREATE OR REPLACE FUNCTION get_facilities_paginated(
    _page INT DEFAULT 1,
    _limit INT DEFAULT 10,
    _org_id INT DEFAULT NULL,
    _name TEXT DEFAULT NULL,
    _city TEXT DEFAULT NULL
)
RETURNS TABLE (
    facility_id INT,
    org_id INT,
    name TEXT,
    gst_number TEXT,
    address_line1 TEXT,
    address_line2 TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    postal_code TEXT,
    timezone TEXT,
    latitude DECIMAL,
    longitude DECIMAL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
) AS $$
BEGIN
    RETURN QUERY
    SELECT *
    FROM facilities
    WHERE
        (_org_id IS NULL OR org_id = _org_id) AND
        (_name IS NULL OR name ILIKE '%' || _name || '%') AND
        (_city IS NULL OR city ILIKE '%' || _city || '%')
    ORDER BY facility_id
    OFFSET (_page - 1) * _limit
    LIMIT _limit;
END;
$$ LANGUAGE plpgsql;


CREATE OR REPLACE FUNCTION update_facility(
    _facility_id INT,
    _org_id INT,
    _name TEXT,
    _gst_number TEXT DEFAULT NULL,
    _address_line1 TEXT DEFAULT NULL,
    _address_line2 TEXT DEFAULT NULL,
    _city TEXT DEFAULT NULL,
    _state TEXT DEFAULT NULL,
    _country TEXT DEFAULT NULL,
    _postal_code TEXT DEFAULT NULL,
    _timezone TEXT DEFAULT NULL,
    _latitude DECIMAL DEFAULT NULL,
    _longitude DECIMAL DEFAULT NULL
) RETURNS VOID AS $$
BEGIN
    UPDATE facilities
    SET
        org_id = _org_id,
        name = _name,
        gst_number = _gst_number,
        address_line1 = _address_line1,
        address_line2 = _address_line2,
        city = _city,
        state = _state,
        country = _country,
        postal_code = _postal_code,
        timezone = _timezone,
        latitude = _latitude,
        longitude = _longitude,
        updated_at = NOW()
    WHERE facility_id = _facility_id;
END;
$$ LANGUAGE plpgsql;


CREATE OR REPLACE FUNCTION delete_facility(_facility_id INT)
RETURNS VOID AS $$
BEGIN
    DELETE FROM facilities
    WHERE facility_id = _facility_id;
END;
$$ LANGUAGE plpgsql;



CREATE OR REPLACE FUNCTION get_all_facilities(
    search_name TEXT DEFAULT NULL,  -- Optional parameter to filter by name
    page INT DEFAULT 1,             -- The page number (default is 1)
    page_size INT DEFAULT 10        -- The number of records per page (default is 10)
)
RETURNS SETOF facilities AS $$
BEGIN
  RETURN QUERY
    SELECT *
    FROM facilities
    WHERE (search_name IS NULL OR name ILIKE '%' || search_name || '%')  -- Filter by name if provided
    ORDER BY facility_id DESC
    LIMIT page_size
    OFFSET (page - 1) * page_size;  -- Calculate the offset based on page and page_size
END;
$$ LANGUAGE plpgsql;




CREATE TABLE projects (
    project_id SERIAL PRIMARY KEY,
 
    industry VARCHAR(100),
    organization_name VARCHAR(255),
    org_id INTEGER NOT NULL REFERENCES organizations(org_id) ON DELETE CASCADE,
     facility_name VARCHAR(255),
    facility_id INTEGER REFERENCES facilities(facility_id) ON DELETE SET NULL,
    facility_code VARCHAR(100),  
 
    responsible_party VARCHAR(255),
    intended_user VARCHAR(255),
    intended_use_of_inventory TEXT,
    organizational_boundary VARCHAR(255),  
    organizational_boundary_type VARCHAR(50),  
 
 
    reporting_protocol VARCHAR(100),
    base_year VARCHAR(10),
    reporting_period_from DATE,
    reporting_period_to DATE,
    access_given_to_users TEXT,  
    status TEXT CHECK (
        status IN ('draft', 'submitted', 'approved', 'verified')
    ) DEFAULT 'draft', 
    project_status  VARCHAR(20) DEFAULT 'active',
    approved_by VARCHAR(255),
    approved_at TIMESTAMP,
 
    created_by VARCHAR(255) DEFAULT 'custom',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE OR REPLACE FUNCTION fn_create_project(
     p_project varchar,      
    p_project_des text,
    p_industry varchar,
    p_organization_name varchar,
    p_org_id integer,
    p_facility_name varchar,
    p_facility_id varchar,
    p_facility_code integer,
    p_responsible_party varchar,
    p_intended_user varchar,
    p_intended_use_of_inventory varchar,
    p_organizational_boundary text,
    p_organizational_boundary_type varchar,
    p_reporting_protocol varchar,
    p_base_year varchar,
    p_reporting_period_from date,
    p_reporting_period_to date,
    p_access_given_to_users text,
    p_created_by varchar
)
RETURNS projects AS $$
DECLARE
    new_project projects;
BEGIN
    INSERT INTO projects (
        project, project_des,industry, organization_name, organization, facility_name, facility_id,
        facility_code, responsible_party, intended_user, intended_use_of_inventory,
        organizational_boundary, organizational_boundary_type, reporting_protocol,
        base_year, reporting_period_from, reporting_period_to,
        access_given_to_users, created_by
    )
    VALUES (
        p_project, p_project_des,p_industry, p_organization_name, p_org_id, p_facility_name, p_facility_id,
        p_facility_code, p_responsible_party, p_intended_user, p_intended_use_of_inventory,
        p_organizational_boundary, p_organizational_boundary_type, p_reporting_protocol,
        p_base_year, p_reporting_period_from, p_reporting_period_to,
        p_access_given_to_users, p_created_by
    )
    RETURNING * INTO new_project;

    RETURN new_project;
END;
$$ LANGUAGE plpgsql;


-- emission_entries
CREATE TABLE emission_entries (
    id SERIAL PRIMARY KEY,
    project_id INTEGER,
    facility_id INTEGER,
    type VARCHAR(100),
    category VARCHAR(100),
    sub_category VARCHAR(100),
    unit VARCHAR(50),
    data_type VARCHAR(50),
    database_source VARCHAR(255),
    ef_value_kg NUMERIC
);

CREATE OR REPLACE FUNCTION add_emission_entry(
    p_project_id INTEGER,
    p_facility_id INTEGER,
    p_type VARCHAR,
    p_category VARCHAR,
    p_sub_category VARCHAR,
    p_unit VARCHAR,
    p_data_type VARCHAR,
    p_database_source VARCHAR,
    p_ef_value_kg NUMERIC
)
RETURNS JSON AS $$
DECLARE
    new_id INTEGER;
BEGIN
    INSERT INTO emission_entries (
        project_id, facility_id, type, category, sub_category,
        unit, data_type, database_source, ef_value_kg
    ) VALUES (
        p_project_id, p_facility_id, p_type, p_category, p_sub_category,
        p_unit, p_data_type, p_database_source, p_ef_value_kg
    )
    RETURNING id INTO new_id;

    RETURN json_build_object('status', true, 'message', 'Entry added successfully', 'id', new_id);
END;
$$ LANGUAGE plpgsql;


CREATE OR REPLACE FUNCTION get_all_emission_entries()
RETURNS TABLE(
    id INT,
    project_id INT,
    facility_id INT,
    type VARCHAR,
    category VARCHAR,
    sub_category VARCHAR,
    unit VARCHAR,
    data_type VARCHAR,
    database_source VARCHAR,
    ef_value_kg NUMERIC
) AS $$
BEGIN
    RETURN QUERY SELECT * FROM emission_entries ORDER BY id DESC;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_emission_entry_by_id(p_id INT)
RETURNS TABLE(
    id INT,
    project_id INT,
    facility_id INT,
    type VARCHAR,
    category VARCHAR,
    sub_category VARCHAR,
    unit VARCHAR,
    data_type VARCHAR,
    database_source VARCHAR,
    ef_value_kg NUMERIC
) AS $$
BEGIN
    RETURN QUERY SELECT * FROM emission_entries WHERE id = p_id;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION update_emission_entry(
    p_id INT,
    p_project_id INTEGER,
    p_facility_id INTEGER,
    p_type VARCHAR,
    p_category VARCHAR,
    p_sub_category VARCHAR,
    p_unit VARCHAR,
    p_data_type VARCHAR,
    p_database_source VARCHAR,
    p_ef_value_kg NUMERIC
)
RETURNS JSON AS $$
BEGIN
    UPDATE emission_entries
    SET project_id = p_project_id,
        facility_id = p_facility_id,
        type = p_type,
        category = p_category,
        sub_category = p_sub_category,
        unit = p_unit,
        data_type = p_data_type,
        database_source = p_database_source,
        ef_value_kg = p_ef_value_kg
    WHERE id = p_id;

    RETURN json_build_object('status', true, 'message', 'Entry updated successfully');
END;
$$ LANGUAGE plpgsql;


CREATE OR REPLACE FUNCTION update_emission_entry(
    p_id INT,
    p_project_id INTEGER,
    p_facility_id INTEGER,
    p_type VARCHAR,
    p_category VARCHAR,
    p_sub_category VARCHAR,
    p_unit VARCHAR,
    p_data_type VARCHAR,
    p_database_source VARCHAR,
    p_ef_value_kg NUMERIC
)
RETURNS JSON AS $$
BEGIN
    UPDATE emission_entries
    SET project_id = p_project_id,
        facility_id = p_facility_id,
        type = p_type,
        category = p_category,
        sub_category = p_sub_category,
        unit = p_unit,
        data_type = p_data_type,
        database_source = p_database_source,
        ef_value_kg = p_ef_value_kg
    WHERE id = p_id;

    RETURN json_build_object('status', true, 'message', 'Entry updated successfully');
END;
$$ LANGUAGE plpgsql;
