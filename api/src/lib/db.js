import sql from "mssql";

let poolPromise;

function getRequiredSetting(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function getPool() {
  if (!poolPromise) {
    const pool = new sql.ConnectionPool({
      server: getRequiredSetting("SQL_SERVER"),
      database: getRequiredSetting("SQL_DATABASE"),
      user: getRequiredSetting("SQL_USER"),
      password: getRequiredSetting("SQL_PASSWORD"),
      options: {
        encrypt: true,
        trustServerCertificate: false,
      },
      connectionTimeout: 60000,
      requestTimeout: 30000,
    });

    poolPromise = pool.connect().catch((error) => {
      poolPromise = undefined;
      throw error;
    });
  }

  return poolPromise;
}

export async function saveRegistration({ eventId, nom, email }) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("eventId", sql.NVarChar(100), eventId)
    .input("nom", sql.NVarChar(150), nom)
    .input("email", sql.NVarChar(254), email)
    .query(
      `INSERT INTO dbo.Registrations (EventId, Nom, Email)
       OUTPUT INSERTED.Id AS id, INSERTED.CreatedAt AS createdAt
       VALUES (@eventId, @nom, @email)`,
    );

  return result.recordset[0];
}
