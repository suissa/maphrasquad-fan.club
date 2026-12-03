/**
 * ChappiePass — Esquemas de Banco de Dados (SQLite e PostgreSQL)
 */

const SQLITE_SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  phone TEXT UNIQUE NOT NULL,
  display_name TEXT,
  awaiting_name INTEGER DEFAULT 0,
  onboarded INTEGER DEFAULT 0,
  authenticated_at INTEGER,
  encryption_key_id TEXT,
  pending_requests TEXT DEFAULT '[]',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);

CREATE TABLE IF NOT EXISTS passkey_credentials (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  public_key TEXT NOT NULL,
  counter INTEGER NOT NULL DEFAULT 0,
  transports TEXT DEFAULT '[]',
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_passkeys_user_id ON passkey_credentials(user_id);

CREATE TABLE IF NOT EXISTS magic_links (
  jti TEXT PRIMARY KEY,
  phone TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  used INTEGER DEFAULT 0,
  chappie_pass TEXT,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_links_phone ON magic_links(phone);

CREATE TABLE IF NOT EXISTS challenges (
  phone TEXT PRIMARY KEY,
  mode TEXT NOT NULL,
  challenge TEXT NOT NULL,
  jti TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS access_grants (
  access TEXT PRIMARY KEY,
  token TEXT NOT NULL,
  username TEXT NOT NULL,
  user_id TEXT NOT NULL,
  phone TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  consumed INTEGER DEFAULT 0,
  session_binding TEXT
);

CREATE INDEX IF NOT EXISTS idx_grants_expires ON access_grants(expires_at);
`;

const POSTGRES_SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  phone VARCHAR(32) UNIQUE NOT NULL,
  display_name VARCHAR(255),
  awaiting_name BOOLEAN DEFAULT FALSE,
  onboarded BOOLEAN DEFAULT FALSE,
  authenticated_at BIGINT,
  encryption_key_id VARCHAR(128),
  pending_requests JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);

CREATE TABLE IF NOT EXISTS passkey_credentials (
  id VARCHAR(512) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  public_key TEXT NOT NULL,
  counter BIGINT NOT NULL DEFAULT 0,
  transports JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_passkeys_user_id ON passkey_credentials(user_id);

CREATE TABLE IF NOT EXISTS magic_links (
  jti VARCHAR(255) PRIMARY KEY,
  phone VARCHAR(32) NOT NULL,
  expires_at BIGINT NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  chappie_pass JSONB,
  created_at BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_links_phone ON magic_links(phone);

CREATE TABLE IF NOT EXISTS challenges (
  phone VARCHAR(32) PRIMARY KEY,
  mode VARCHAR(16) NOT NULL,
  challenge VARCHAR(512) NOT NULL,
  jti VARCHAR(255) NOT NULL,
  expires_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS access_grants (
  access VARCHAR(255) PRIMARY KEY,
  token TEXT NOT NULL,
  username VARCHAR(255) NOT NULL,
  user_id VARCHAR(64) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  expires_at BIGINT NOT NULL,
  consumed BOOLEAN DEFAULT FALSE,
  session_binding JSONB
);

CREATE INDEX IF NOT EXISTS idx_grants_expires ON access_grants(expires_at);
`;

module.exports = {
  SQLITE_SCHEMA,
  POSTGRES_SCHEMA,
};
