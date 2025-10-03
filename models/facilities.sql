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

