

--maping employee and manager table
/*CREATE TABLE employee_manager_mapping (
  id SERIAL PRIMARY KEY,
  employee_id INT REFERENCES users(id) ON DELETE CASCADE,
  manager_id INT REFERENCES users(id) ON DELETE CASCADE,
  assigned_by INT REFERENCES users(id),  -- admin who assigned
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

--document table
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    employee_id VARCHAR NOT NULL,
    manager_id VARCHAR NOT NULL,
    file_name VARCHAR,
    file_data BYTEA,               -- <== PDF binary stored here
    status VARCHAR DEFAULT 'pending',  -- pending, approved, rejected
    created_at TIMESTAMP DEFAULT NOW()
);*/

--creating a table for review 

CREATE TABLE documents (
    document_id SERIAL PRIMARY KEY,
    employee_id VARCHAR REFERENCES users(role_based_id) ON DELETE CASCADE,
    manager_id VARCHAR REFERENCES users(role_based_id) ON DELETE CASCADE,
    file_path TEXT NOT NULL,                -- path to uploaded file
    review_file_path TEXT,                  -- path to improved/reviewed file
    status TEXT CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
    review_feedback TEXT,                   -- reason if rejected
    version INT DEFAULT 1,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP
);












