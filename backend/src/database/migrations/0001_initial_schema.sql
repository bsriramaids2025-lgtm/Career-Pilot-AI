-- ====================================================================
-- CareerPilot AI - PostgreSQL Relational Initial Migration (0001_initial_schema.sql)
-- Complete 20-table DDL schema with Foreign Keys, Indexes, Constraints, and Timestamps
-- ====================================================================

-- 1. USERS
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT,
    role VARCHAR(32) NOT NULL DEFAULT 'student',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS users_email_idx ON users(email);
CREATE INDEX IF NOT EXISTS users_role_idx ON users(role);

-- 2. PROFILES
CREATE TABLE IF NOT EXISTS profiles (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    avatar TEXT,
    degree VARCHAR(255) NOT NULL DEFAULT 'Bachelor of Technology',
    major VARCHAR(255) NOT NULL DEFAULT 'Computer Science',
    graduation_year INT NOT NULL DEFAULT 2026,
    cgpa DOUBLE PRECISION NOT NULL DEFAULT 8.5 CHECK (cgpa >= 0.0 AND cgpa <= 10.0),
    university VARCHAR(255) NOT NULL DEFAULT 'Technology Institute',
    target_role_id VARCHAR(64),
    target_company_types JSONB DEFAULT '["Tier 1 Tech", "AI Startups"]'::jsonb,
    expected_salary VARCHAR(128) DEFAULT '$120,000 - $150,000',
    bio TEXT,
    github_url TEXT,
    linkedin_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS profiles_user_id_idx ON profiles(user_id);
CREATE INDEX IF NOT EXISTS profiles_cgpa_idx ON profiles(cgpa);

-- 3. SKILLS
CREATE TABLE IF NOT EXISTS skills (
    id VARCHAR(64) PRIMARY KEY,
    canonical_name VARCHAR(128) NOT NULL UNIQUE,
    display_name VARCHAR(128) NOT NULL,
    category VARCHAR(64) NOT NULL DEFAULT 'general',
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS skills_category_idx ON skills(category);
CREATE INDEX IF NOT EXISTS skills_canonical_idx ON skills(canonical_name);

-- 4. USER_SKILLS
CREATE TABLE IF NOT EXISTS user_skills (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    skill_id VARCHAR(64) NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    level INT NOT NULL DEFAULT 5 CHECK (level >= 0 AND level <= 10),
    verified BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT user_skill_unique UNIQUE(user_id, skill_id)
);
CREATE INDEX IF NOT EXISTS user_skills_user_id_idx ON user_skills(user_id);
CREATE INDEX IF NOT EXISTS user_skills_skill_id_idx ON user_skills(skill_id);

-- 5. ROLES
CREATE TABLE IF NOT EXISTS roles (
    id VARCHAR(64) PRIMARY KEY,
    role_name VARCHAR(255) NOT NULL,
    category VARCHAR(128) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS roles_category_idx ON roles(category);

-- 6. ROLE_SKILLS
CREATE TABLE IF NOT EXISTS role_skills (
    id VARCHAR(64) PRIMARY KEY,
    role_id VARCHAR(64) NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    skill_id VARCHAR(64) NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    required_level INT NOT NULL DEFAULT 7 CHECK (required_level >= 0 AND required_level <= 10),
    is_critical BOOLEAN NOT NULL DEFAULT FALSE,
    weight DOUBLE PRECISION NOT NULL DEFAULT 1.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT role_skill_unique UNIQUE(role_id, skill_id)
);
CREATE INDEX IF NOT EXISTS role_skills_role_id_idx ON role_skills(role_id);

-- 7. RESUMES
CREATE TABLE IF NOT EXISTS resumes (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(64) NOT NULL DEFAULT 'application/pdf',
    raw_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS resumes_user_id_idx ON resumes(user_id);

-- 8. RESUME_ANALYSES
CREATE TABLE IF NOT EXISTS resume_analyses (
    id VARCHAR(64) PRIMARY KEY,
    resume_id VARCHAR(64) REFERENCES resumes(id) ON DELETE SET NULL,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    ats_score INT NOT NULL DEFAULT 75 CHECK (ats_score >= 0 AND ats_score <= 100),
    overall_quality VARCHAR(64) NOT NULL DEFAULT 'Good',
    word_count INT NOT NULL DEFAULT 450,
    impact_verb_count INT NOT NULL DEFAULT 12,
    quantified_achievements_score INT NOT NULL DEFAULT 70,
    strengths JSONB DEFAULT '[]'::jsonb,
    improvements JSONB DEFAULT '[]'::jsonb,
    missing_keywords JSONB DEFAULT '[]'::jsonb,
    suggested_bullet_points JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS resume_analyses_user_id_idx ON resume_analyses(user_id);
CREATE INDEX IF NOT EXISTS resume_analyses_ats_idx ON resume_analyses(ats_score);

-- 9. PROJECTS
CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(128) NOT NULL DEFAULT 'AI & Full Stack',
    priority VARCHAR(32) NOT NULL DEFAULT 'medium',
    description TEXT NOT NULL,
    tech_stack JSONB DEFAULT '[]'::jsonb,
    github_url TEXT,
    live_url TEXT,
    progress INT NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    budget VARCHAR(128),
    timeline_deadline VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS projects_user_id_idx ON projects(user_id);
CREATE INDEX IF NOT EXISTS projects_priority_idx ON projects(priority);

-- 10. PROJECT_SKILLS
CREATE TABLE IF NOT EXISTS project_skills (
    id VARCHAR(64) PRIMARY KEY,
    project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    skill_id VARCHAR(64) NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT project_skill_unique UNIQUE(project_id, skill_id)
);

-- 11. SKILL_GAPS
CREATE TABLE IF NOT EXISTS skill_gaps (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id VARCHAR(64) NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    skill_id VARCHAR(64) NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    current_level INT NOT NULL DEFAULT 0,
    required_level INT NOT NULL DEFAULT 7,
    gap INT NOT NULL DEFAULT 7,
    priority_score DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    priority VARCHAR(32) NOT NULL DEFAULT 'MEDIUM',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS skill_gaps_user_role_idx ON skill_gaps(user_id, role_id);
CREATE INDEX IF NOT EXISTS skill_gaps_priority_idx ON skill_gaps(priority);

-- 12. ROADMAPS
CREATE TABLE IF NOT EXISTS roadmaps (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id VARCHAR(64) NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    candidate_readiness INT NOT NULL DEFAULT 60,
    total_estimated_hours INT NOT NULL DEFAULT 80,
    completed_items_count INT NOT NULL DEFAULT 0,
    total_items_count INT NOT NULL DEFAULT 10,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS roadmaps_user_role_idx ON roadmaps(user_id, role_id);

-- 13. ROADMAP_ITEMS
CREATE TABLE IF NOT EXISTS roadmap_items (
    id VARCHAR(64) PRIMARY KEY,
    roadmap_id VARCHAR(64) NOT NULL REFERENCES roadmaps(id) ON DELETE CASCADE,
    phase_number INT NOT NULL DEFAULT 1,
    phase_title VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    skill_id VARCHAR(64) REFERENCES skills(id) ON DELETE SET NULL,
    priority VARCHAR(32) NOT NULL DEFAULT 'HIGH',
    estimated_hours INT NOT NULL DEFAULT 10,
    learning_objective TEXT,
    project_task TEXT,
    status VARCHAR(32) NOT NULL DEFAULT 'NOT_STARTED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS roadmap_items_roadmap_id_idx ON roadmap_items(roadmap_id);

-- 14. ROADMAP_PROGRESS
CREATE TABLE IF NOT EXISTS roadmap_progress (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    roadmap_item_id VARCHAR(64) NOT NULL REFERENCES roadmap_items(id) ON DELETE CASCADE,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_at TIMESTAMP WITH TIME ZONE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT user_roadmap_item_unique UNIQUE(user_id, roadmap_item_id)
);

-- 15. PREDICTIONS
CREATE TABLE IF NOT EXISTS predictions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id VARCHAR(64) REFERENCES roles(id) ON DELETE SET NULL,
    prediction INT NOT NULL DEFAULT 1,
    probability DOUBLE PRECISION NOT NULL DEFAULT 0.85,
    readiness_band VARCHAR(128) NOT NULL DEFAULT 'High Placement Probability',
    model_name VARCHAR(128) NOT NULL DEFAULT 'XGBoost Ensemble',
    model_version VARCHAR(64) NOT NULL DEFAULT 'v3.0.0',
    feature_inputs JSONB NOT NULL DEFAULT '{}'::jsonb,
    explanations JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS predictions_user_id_idx ON predictions(user_id);

-- 16. MODEL_VERSIONS
CREATE TABLE IF NOT EXISTS model_versions (
    id VARCHAR(64) PRIMARY KEY,
    model_name VARCHAR(128) NOT NULL,
    version VARCHAR(64) NOT NULL,
    accuracy DOUBLE PRECISION NOT NULL DEFAULT 0.92,
    precision DOUBLE PRECISION NOT NULL DEFAULT 0.91,
    recall DOUBLE PRECISION NOT NULL DEFAULT 0.93,
    f1_score DOUBLE PRECISION NOT NULL DEFAULT 0.92,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    trained_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS model_versions_active_idx ON model_versions(is_active);

-- 17. COMPANIES
CREATE TABLE IF NOT EXISTS companies (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    tier VARCHAR(64) NOT NULL DEFAULT 'Tier 1 Tech',
    category VARCHAR(128) NOT NULL DEFAULT 'Technology',
    logo_url TEXT,
    website_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS companies_tier_idx ON companies(tier);

-- 18. JOB_ROLES
CREATE TABLE IF NOT EXISTS job_roles (
    id VARCHAR(64) PRIMARY KEY,
    company_id VARCHAR(64) NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    role_id VARCHAR(64) NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    min_cgpa DOUBLE PRECISION NOT NULL DEFAULT 7.5,
    min_experience_years DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    salary_range VARCHAR(128) NOT NULL DEFAULT '$120k - $160k',
    location VARCHAR(128) NOT NULL DEFAULT 'Remote / Hybrid',
    status VARCHAR(32) NOT NULL DEFAULT 'OPEN',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS job_roles_company_role_idx ON job_roles(company_id, role_id);

-- 19. INTERVIEW_ATTEMPTS
CREATE TABLE IF NOT EXISTS interview_attempts (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id VARCHAR(64) REFERENCES roles(id) ON DELETE SET NULL,
    question_category VARCHAR(128) NOT NULL DEFAULT 'Technical Core',
    score INT NOT NULL DEFAULT 80,
    duration_seconds INT NOT NULL DEFAULT 1800,
    feedback TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS interview_attempts_user_id_idx ON interview_attempts(user_id);

-- 20. AUDIT_LOGS
CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(255) NOT NULL,
    category VARCHAR(128) NOT NULL,
    actor VARCHAR(255) NOT NULL,
    details TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS audit_logs_category_idx ON audit_logs(category);
CREATE INDEX IF NOT EXISTS audit_logs_timestamp_idx ON audit_logs(timestamp);
