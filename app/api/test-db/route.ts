import { testDatabaseConnection } from "@/src/server/config/db";

export async function GET() {
  try {
    await testDatabaseConnection();
    console.info("MySQL connection check succeeded.");
    return Response.json({
      status: "ok",
      message: "MySQL connection succeeded.",
    });
  } catch (error) {
    console.error("MySQL connection check failed:", error);
    return Response.json(
      {
        status: "error",
        message: "MySQL connection failed. Check the server console for details.",
      },
      { status: 503 }
    );
  }
}
