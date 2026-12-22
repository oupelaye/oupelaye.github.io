export default function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 leading-relaxed text-neutral-200 sm:py-16">
      <h1 className="mt-4 text-4xl font-black text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-neutral-400">
        Last update: <time dateTime="2026-12-22">December 22, 2026</time>
      </p>
      <p className="mt-4">
        This policy applies to games published by Oupelaye Studio.
      </p>

      <section className="mt-8" aria-labelledby="data">
        <h2 id="data" className="text-xl font-bold text-white">
          Data collection and sharing
        </h2>
        <p className="mt-2">
          Games covered by this policy do not access, collect, use, or share
          personal or sensitive user data, including device identifiers. They do
          not display ads or track players.
        </p>
        <p className="mt-2">
          Third-party stores and platforms may handle data separately when you
          use their services. See their own privacy policies for details.
        </p>
      </section>

      <section className="mt-8" aria-labelledby="retention">
        <h2 id="retention" className="text-xl font-bold text-white">
          Security, retention, and deletion
        </h2>
        <p className="mt-2">
          Games covered by this policy do not send personal data to Oupelaye
          Studio. We do not store any personal data from gameplay on our
          servers, so there is no such data for us to retain or delete.
        </p>
        <p className="mt-2">
          If you email us, we use your email address and message to respond to
          your inquiry. Access is limited to those handling the inquiry. We keep
          the correspondence only as long as needed to handle your inquiry or as
          required by law. You can contact us to request deletion of your
          correspondence.
        </p>
      </section>

      <section className="mt-8" aria-labelledby="contact">
        <h2 id="contact" className="text-xl font-bold text-white">
          Privacy contact
        </h2>
        <p className="mt-2">
          <a
            className="underline underline-offset-4 hover:text-white"
            href="mailto:oupelaye.studio@gmail.com"
          >
            oupelaye.studio@gmail.com
          </a>
        </p>
      </section>
    </main>
  );
}
