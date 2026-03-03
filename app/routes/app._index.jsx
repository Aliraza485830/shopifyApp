import { useEffect, useState } from "react";
import { Form, useActionData, useLoaderData } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  const settings = await prisma.shopSettings.findUnique({
    where: { shop },
  });

  return {
    company: settings?.company_name || "",
    domain: settings?.domain_name || "",
  };
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();

  const company = formData.get("company")?.toString().trim() || "";
  const domain = formData.get("domain")?.toString().trim() || "";

  const errors = {};

  if (!company) {
    errors.company = "Company name is required";
  }

  if (!domain) {
    errors.domain = "Domain name is required";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
      values: { company, domain },
    };
  }

  await prisma.shopSettings.upsert({
    where: { shop },
    update: {
      company_name: company,
      domain_name: domain,
    },
    create: {
      shop,
      company_name: company,
      domain_name: domain,
    },
  });

  return {
    ok: true,
    values: { company, domain },
  };
};

export default function Index() {
  const loaderData = useLoaderData();
  const actionData = useActionData();
  const shopify = useAppBridge();

  const [company, setCompany] = useState(
    actionData?.values?.company ?? loaderData.company ?? "",
  );
  const [domain, setDomain] = useState(
    actionData?.values?.domain ?? loaderData.domain ?? "",
  );

  const errors = actionData?.errors || {};

  useEffect(() => {
    if (actionData?.ok) {
      shopify.toast.show("Settings saved");
    }
  }, [actionData?.ok, shopify]);

  return (
    <s-page heading="Live Chat Settings">
      <Form method="post">
        <s-section heading="Configure your live chat">
          <s-paragraph>
            Set the company and domain used to load your Liveadmins chat
            widget.
          </s-paragraph>

          <s-text-field
            name="company"
            label="Company name"
            value={company}
            onChange={(e) => setCompany(e.currentTarget.value)}
            autocomplete="on"
            error={errors.company}
            required
          ></s-text-field>

          <s-text-field
            name="domain"
            label="Domain name"
            details="For example: example.com"
            value={domain}
            onChange={(e) => setDomain(e.currentTarget.value)}
            autocomplete="on"
            error={errors.domain}
            required
          ></s-text-field>

          {errors.form && (
            <s-text appearance="critical">{errors.form}</s-text>
          )}

          <s-stack direction="inline" gap="base">
            <s-button type="submit">Save settings</s-button>
          </s-stack>
        </s-section>
      </Form>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};

