export default function AppAbout() {
  return (
    <>
      <s-page heading="About LiveAdmins">
        <s-section heading="What LiveAdmins does">
          <s-paragraph>
            LiveAdmins provides customer engagement tools focused on live chat and
            automation. Their offerings include a managed live chat service, a chatbot
            (Pebble), live chat software, and hybrid solutions that combine human and
            AI-driven conversations.
          </s-paragraph>
        </s-section>

        <s-section heading="Common use cases">
          <s-unordered-list>
            <s-list-item>Convert visitors into leads</s-list-item>
            <s-list-item>Real-time customer support and sales assistance</s-list-item>
            <s-list-item>Multilingual chat experiences</s-list-item>
            <s-list-item>Automations and chat + human handoff flows</s-list-item>
          </s-unordered-list>
        </s-section>

        <s-section heading="Integrations">
          <s-paragraph>
            LiveAdmins highlights integrations including Facebook, Google Analytics,
            WhatsApp, and Google Tag Manager.
          </s-paragraph>
        </s-section>

        <s-section heading="Get pricing / demos / support">
          <s-paragraph>
            For current pricing, demos, and full product details, visit{" "}
            <s-link href="https://www.liveadmins.com/" target="_blank">
              liveadmins.com
            </s-link>
            .
          </s-paragraph>
        </s-section>

        <s-section heading="Company info">
          <s-paragraph>
            Address : 205 North Michigan Avenue, Suite
            810, Chicago, IL 60601 (United States).
          </s-paragraph>
        </s-section>
      </s-page>
    </>
  )
}