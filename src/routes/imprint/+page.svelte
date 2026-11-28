<svelte:head>
  <title>Impressum & Datenschutz — Celina Maria Kammerhofer</title>
  <meta name="description" content="Impressum und Datenschutzerklärung von Celina Maria Kammerhofer, Designerin aus St. Leonhard, Österreich." />
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="https://celina.design/imprint" />
</svelte:head>

<script>
    import Marquee from "$lib/components/Marquee.svelte";

    // No specific script logic needed for this static page

    import Navbar from "$lib/components/NavPille.svelte";
    import Footer from "$lib/footer/FooterBrief.svelte";

</script>
<div class="legal-page">
    <div class="nav-header">
        <a href="/" class="back-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Back to Home</span>
        </a>
    </div>

    <div class="legal-content">
        <h1>Imprint & Privacy</h1>

        <div class="section-block">
            <h2>Legal Disclosure (Impressum)</h2>
            <p class="subtitle">Disclosure according to § 25 Media Act (MedienG)</p>

            <p class="private-note">
                <strong>Note:</strong> The content serves to showcase personal skills and visual works.
            </p>

            <div class="address-block">
                <strong>Media Proprietor & Publisher</strong><br>
                Celina Maria Kammerhofer<br>
                Mandarfen 81 <br>
                6481 St. Leonhard <br>
                Austria
            </div>

            <div class="contact-block">
                <h3>Contact</h3>
                <p>
                    Email: <a href="mailto:hi@celina.design">hi@celina.design</a>
                </p>
            </div>

            <div class="purpose-block">
                <h3>Purpose of the Website</h3>
                <p>
                    Online portfolio for the presentation of design and coding projects.
                </p>
            </div>

            <div class="development-block">
                <h3>Development</h3>
                <p>
                    Initial development by <a href="http://sl1.at" target="_blank" rel="noopener noreferrer">Sascha Lorenz</a>. The site was co-developed, customized and adapted by me.
                </p>
            </div>

            <div class="liability-block">
                <h3>Liability for Content</h3>
                <p>
                    The content and works created by the site operator on these pages are subject to copyright law. Duplication, processing, distribution, and any kind of exploitation require the written consent of the respective author or creator. Third-party contents (e.g., projects realized with agencies) are marked as such.
                </p><br>
                <p>This portfolio contains links to external third-party websites. I have no influence on the contents of those websites, therefore I cannot assume any liability for these external contents.</p>
            </div>
        </div>

        <hr class="divider" />

        <div class="section-block">
            <h2>Privacy Notice (Datenschutzerklärung)</h2>
            
            <h3>1. General Information</h3>
            <p>
                The following information provides a simple overview of what happens to your personal data when you visit this website. The operator of this website takes the protection of your personal data very seriously. I treat your personal data confidentially and in accordance with the statutory data protection regulations (GDPR/DSGVO).
            </p>

            <h3>2. Hosting</h3>
            <p>
                This website is hosted by an external service provider (GitHub Pages, GitHub Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, USA). The provider of the pages automatically collects and stores information in so-called server log files, which your browser automatically transmits to us. This includes: IP address, browser type/version, operating system, referrer URL, and time of the server request. This data is not merged with other data sources.
            </p>

            <h3>3. Data Collection on this Website</h3>
            <h4>Cookies</h4>
            <p>
                This website aims to use as few cookies as possible. Only technically necessary cookies are used to ensure the proper operation of the website. No advertising or tracking cookies are used.
            </p>

            <h4>Contact via Email</h4>
            <p>
                If you contact me via email, your inquiry, including all resulting personal data (name, email address, message), will be stored and processed by me for the purpose of processing your request. I do not pass on this data without your consent.
            </p>
            <h4>Fonts</h4>
            <p>To ensure a consistent display of fonts, this page uses web fonts. The main fonts are hosted on the same server as this website. The handwriting font (Caveat) is loaded from Google Fonts, a service of Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. When you access a page, your browser connects to Google servers and transmits your IP address. The legal basis is my legitimate interest in a consistent presentation of this website (Art. 6 (1) (f) GDPR).</p>

            <h4>Other Embedded Resources</h4>
            <p>To display 3D graphics, files are loaded from Spline (prod.spline.design). A script is loaded from the content delivery network unpkg.com. In both cases your browser transmits your IP address and technical connection data to these providers, which may be located outside the EU. The legal basis is my legitimate interest in providing this website (Art. 6 (1) (f) GDPR).</p>

            <h4>YouTube Videos</h4>
            <p>This website embeds music videos from YouTube, a service of Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. The videos are embedded in privacy-enhanced mode (youtube-nocookie.com). No connection to YouTube is established until you actively start a video by clicking "Play" or "Musikvideo abspielen". Only then is data such as your IP address, browser information and the page you are visiting transmitted to YouTube, and YouTube may store information on your device. If you are signed in to a Google account, YouTube may be able to associate this with your account. Data may be transferred to Google LLC in the USA, which is certified under the EU-US Data Privacy Framework. The legal basis is your consent given by clicking (Art. 6 (1) (a) GDPR). Further information can be found in Google's privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a>.</p>


            <h3>4. Your Rights</h3>
            <p>
                You have the right to receive information about the origin, recipient, and purpose of your stored personal data free of charge at any time. You also have the right to request the correction or deletion of this data. For this purpose, you can contact me at any time at the email address given in the imprint. You also have the right to lodge a complaint with the competent supervisory authority (Austrian Data Protection Authority).
            </p>
        </div>
    </div>
</div>
<Navbar />
<Marquee items={['UI/UX & Webdesign', 'Branding & Logo', 'Social Media & Marketing', 'Grafik, Illustration & Print', '3D & 2D Animation']} speed={30} />
<div id="kontakt">
    <Footer />
  </div>
<style lang="scss">
    .legal-page {
        background-color: var(--color-white);
        color: var(--color-black);
        min-height: 100vh;
        /* Padding to clear fixed navbar and match project layout */
        padding: 150px 5vw 120px 5vw;
    }

    .nav-header {
        margin-bottom: var(--spacing-40);
        max-width: 800px;
        margin-left: auto;
        margin-right: auto;
    }

    .back-link {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        color: var(--color-black);
        font-family: var(--font-heading);
        font-size: 20px;
        transition: opacity 0.3s ease;

        svg {
            display: block;
        }

        &:hover {
            opacity: 0.7;
        }
    }

    .legal-content {
        max-width: 800px;
        margin: 0 auto;
    }

    h1 {
        font-family: var(--font-heading);
        font-size: 80px; /* Matched to global h1 size */
        line-height: 1;
        margin-bottom: var(--spacing-80);
        color: var(--color-black);
    }

    .section-block {
        margin-bottom: var(--spacing-80);
    }

    h2 {
        font-family: var(--font-heading);
        font-size: 48px;
        margin-bottom: var(--spacing-40);
        color: var(--color-black);
    }

    h3 {
        font-family: var(--font-heading);
        font-size: 32px;
        margin-top: var(--spacing-40);
        margin-bottom: var(--spacing-20);
        color: var(--color-black);
    }

    h4 {
        font-family: var(--font-heading);
        font-size: 24px;
        margin-top: var(--spacing-20);
        margin-bottom: 10px;
        font-style: italic; /* Matching h4 global style */
    }

    p, .address-block {
        font-family: var(--font-reading);
        font-size: 18px;
        line-height: 1.6;
        color: var(--color-black);
        margin-bottom: 20px;
        opacity: 0.9;
    }

    .subtitle {
        font-style: italic;
        opacity: 0.6;
        margin-bottom: var(--spacing-40);
    }

    .private-note {
        background: rgba(0,0,0,0.03);
        padding: 20px;
        border-radius: var(--radius-full);
        font-size: 16px;
        margin-bottom: var(--spacing-40);
    }

    .address-block {
        border-left: 2px solid var(--color-purple); /* Using project purple accent */
        padding-left: 20px;
        margin-bottom: var(--spacing-40);
    }

    .legal-content a {
        color: var(--color-purple);
        text-decoration: underline;
        transition: color 0.2s ease;
        
        &:hover {
            color: var(--color-black);
            text-decoration: none;
        }
    }

    .divider {
        border: 0;
        height: 1px;
        background: rgba(0,0,0,0.1);
        margin: var(--spacing-80) 0;
    }

    @media (max-width: 768px) {
        .legal-page {
            padding: 100px 20px 80px 20px;
        }

        h1 {
            font-size: 48px;
        }

        h2 {
            font-size: 32px;
        }

        h3 {
            font-size: 24px;
        }
    }
</style>