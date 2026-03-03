import prisma from "../db.server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const loader = async ({ request }) => {
  const url = new URL(request.url);
  const shop = url.searchParams.get("shop") || "";

  if (!shop) {
    return Response.json(
      { ok: false, error: "Missing shop parameter" },
      { status: 400, headers: corsHeaders },
    );
  }

  try {
    const settings = await prisma.shopSettings.findUnique({
      where: { shop },
    });

    if (!settings) {
      return Response.json(
        { ok: false, settings: null },
        { headers: corsHeaders },
      );
    }

    return Response.json(
      {
        ok: true,
        settings: {
          company: settings.company_name || "",
          domain: settings.domain_name || "",
        },
      },
      { headers: corsHeaders },
    );
  } catch (error) {
    console.error("Error in /api/get-settings:", error);

    return Response.json(
      { ok: false, error: "Internal error" },
      { status: 500, headers: corsHeaders },
    );
  }
};

