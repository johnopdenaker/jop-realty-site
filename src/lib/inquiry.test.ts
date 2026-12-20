import assert from "node:assert/strict";
import {
  deliverInquiry,
  inquiryBody,
  inquiryLimited,
  inquiryMailto,
  validateInquiry,
} from "./inquiry";
import { EMAIL_INFO, YARD_DESCRIPTION } from "./site";

const validInput = {
  name: "Ada Owner",
  email: "ada@example.com",
  phone: "(610) 555-0100",
  interest: "Outdoor storage",
  timing: "Within the next few months",
  message: "Need yard space for two box trucks.",
  formId: "yard-inquiry",
};

function validInquiry() {
  const parsed = validateInquiry(validInput);
  if (!parsed.ok) throw new Error(parsed.message);
  return parsed.inquiry;
}

async function main() {
  assert.ok(
    YARD_DESCRIPTION.length >= 150 && YARD_DESCRIPTION.length <= 160,
    `yard description length ${YARD_DESCRIPTION.length}`,
  );
  assert.ok(YARD_DESCRIPTION.includes("(610) 813-1014"));
  assert.equal(YARD_DESCRIPTION.includes("331-4838"), false);

  const parsed = validateInquiry(validInput);
  assert.equal(parsed.ok, true);

  const invalidEmail = validateInquiry({ ...validInput, email: "not-an-email" });
  assert.equal(invalidEmail.ok, false);
  if (!invalidEmail.ok) {
    assert.equal(invalidEmail.fieldErrors.email, "Enter a valid email address.");
  }
  const invalidPhone = validateInquiry({ ...validInput, phone: "call me later" });
  assert.equal(invalidPhone.ok, false);
  if (!invalidPhone.ok) {
    assert.equal(
      invalidPhone.fieldErrors.phone,
      "Enter a phone number, or leave that field blank.",
    );
  }
  assert.equal(validateInquiry({ ...validInput, interest: "A penthouse" }).ok, false);
  assert.equal(validateInquiry({ ...validInput, timing: "Yesterday" }).ok, false);
  const emptyRequired = validateInquiry({
    ...validInput,
    name: "",
    email: "",
    message: "   ",
  });
  assert.equal(emptyRequired.ok, false);
  if (!emptyRequired.ok) {
    assert.equal(emptyRequired.fieldErrors.name, "Enter your name.");
    assert.equal(emptyRequired.fieldErrors.email, "Enter a valid email address.");
    assert.equal(emptyRequired.fieldErrors.message, "Tell us what you need.");
  }
  const stripped = validateInquiry({ ...validInput, name: "Ada\nBcc: spam@evil.test" });
  assert.equal(stripped.ok, true);
  if (stripped.ok) assert.equal(stripped.inquiry.name, "Ada Bcc: spam@evil.test");

  const inquiry = validInquiry();
  assert.equal(inquiryBody(inquiry).includes("Page: https://joprealty.com/outdoor-storage-chester-pa"), true);
  const href = inquiryMailto(inquiry);
  assert.ok(href.startsWith(`mailto:${EMAIL_INFO}?`));
  assert.ok(href.includes(encodeURIComponent("Leasing inquiry")));
  assert.equal(href.includes("\n"), false);

  assert.equal(
    await deliverInquiry(inquiry, fetch, { apiKey: "  ", from: "" }),
    "unconfigured",
  );

  const sent = await deliverInquiry(
    inquiry,
    async () => new Response(JSON.stringify({ id: "email_123" }), { status: 200 }),
    { apiKey: "re_test", from: `JOP Realty <${EMAIL_INFO}>` },
  );
  assert.equal(sent, "sent");

  const failed = await deliverInquiry(
    inquiry,
    async () => Response.json({ message: "domain not verified" }, { status: 403 }),
    { apiKey: "re_test" },
  );
  assert.equal(failed, "failed");

  const thrown = await deliverInquiry(
    inquiry,
    async () => {
      throw new Error("network");
    },
    { apiKey: "re_test" },
  );
  assert.equal(thrown, "failed");

  const flood = `flood-${Date.now()}@example.com`;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    assert.equal(inquiryLimited(flood), false);
  }
  assert.equal(inquiryLimited(flood), true);

  console.log("inquiry checks passed");
}

main();
