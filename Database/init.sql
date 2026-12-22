CREATE DATABASE IF NOT EXISTS devops_project_db;
USE devops_project_db;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tasks (title) VALUES ('Welcome Omkar! 3-Tier Database Connected Successfully.');
