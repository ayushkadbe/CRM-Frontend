import StaticInfoPage from "@/components/StaticInfoPage";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <StaticInfoPage
      title="Privacy Policy for AzuWhat Website"
      description={
        <>
          Note: AzuWhat extension policy is available at{" "}
          <a
            href="https://azuwhat.azumary.com/policies"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#169a4d] hover:underline"
          >
            azuwhat.azumary.com/policies
          </a>
          .
        </>
      }
      sections={[
        {
          heading: "Introduction",
          body: [
            'Your privacy is important to us and we believe it is important for you to know what personal data we, AzuWhat ("AzuWhat" or "we"), collect from you (and third parties), why we collect it, how we use it and what rights you might be entitled to as a data subject or consumer.',
            'AzuWhat ("AzuWhat" or "we") refers to the AzuWhat website at azuwhat.azumary.com.',
            'Please note: all information in this privacy notice is applicable to you unless otherwise indicated based on your residency status. For the additional terms which may be applicable to you based on your residency status, please refer to your country-specific terms at the end of this notice. In this notice, term "personal data" is used to represent any information relating to an identified or identifiable person; country-specific notices might adopt a different terminology.',
            "We encourage you to read this notice, together with any additional and more specific information we may provide to you on various occasions when we are collecting or processing personal data on AzuWhat websites, products or applications, events and initiatives so that you are aware of how and the purpose for which we are processing your personal data. (Please note: We issue a different privacy notice which applies where there is an employment relationship between AzuWhat and its employees.)"
          ]
        },
        {
          heading: "How we will use your personal data",
          body: [
            "We may collect different kinds of personal data in several different ways and use it for a number of different purposes:"
          ]
        },
        {
          heading: "To ensure access to our website and online services",
          body: [
            "In general, you can visit azuwhat.azumary.com and its affiliate websites on the World Wide Web without telling us who you are. Our web servers or Affiliates who provide analytics and performance enhancement services may collect:",
            "",
            "IP addresses,",
            "",
            "operating system details,",
            "",
            "browsing details,",
            "",
            "device and connectivity details, and/or",
            "",
            "language settings",
            "",
            "This information is aggregated to measure the number of visits, average time spent on the site, pages viewed and similar information. AzuWhat uses this information to measure the site usage, improve content and to ensure safety and security as well as enhance performance and user experience of the website.",
            "",
            "In few situations, you are required to register to access an authenticated area of the website: in these cases, we will also collect your username and password.",
            "",
            "We may also obtain data from third parties including:",
            "",
            "Social networks, when you grant permission to us to access your data on one or more networks through our website.",
            "",
            "Service providers, who help us to determine a location based on your IP address in order to customize offerings and content to your location.",
            "",
            "Partners with whom we offer co-branded services or engage in joint marketing activities"
          ]
        },
        {
          heading: "How do we use cookies",
          body: [
            <>AzuWhat uses cookies (small text files placed on your device) and similar technologies to facilitate proper functioning of our websites and to help collect data: please read here our <Link to="/cookie-policy" className="text-[#169a4d] hover:underline">full cookie policy</Link>.</>,
            "",
            "Please note that our websites may include links to websites of third parties whose privacy practices differ from those of AzuWhat; if you provide personal data to any of those websites, your data is governed by their privacy statements."
          ]
        },
        {
          heading: "To answer your queries, support and contact requests.",
          body: [
            "If you contact us with queries, requests for more information about initiatives or products or other generic support inquiries, we may need to process personal data about you such as:",
            "",
            "personal and contact details, like full name, company and role, email and address,",
            "",
            "demographic data,",
            "",
            "qualifications and profession, and/or",
            "",
            "the content of your messages to us.",
            "",
            <>For information about managing your contact data, email subscriptions and promotional communications, please use the <Link to="/contact-us" className="text-[#169a4d] hover:underline">contact us form</Link> on azuwhat.azumary.com or affiliate websites where you had given your Personal data.</>
          ]
        },
        {
          heading: "Subscriptions to our promotional communications.",
          body: [
            "If you sign up to receive marketing communications from AzuWhat we may send these by email, post, telephone or any other means of communication.",
            "",
            <>For information about managing your contact data, you may reach out to the contact details provided in the event privacy notice or in the emails you receive, or you may use the <Link to="/contact-us" className="text-[#169a4d] hover:underline">contact us form</Link> on azuwhat.azumary.com or affiliate websites where you had given your Personal data.</>
          ]
        },
        {
          heading: "To administer events and initiatives.",
          body: [
            "AzuWhat frequently organizes events and initiatives, either free to join or by invitation only; in these cases, this privacy notice applies to both participants and speakers, together with any other supplementary information that is provided in relation with each event.",
            "",
            "To allow participants to join the events (including communications pre and post event), we are required to collect and process a limited amount of information, such as",
            "",
            "full name,",
            "",
            "company, job title and business email address,",
            "",
            "telephone number,",
            "",
            "location, and/or",
            "",
            "pictures and video of you.",
            "",
            'Where a hospitality service is provided, we may also collect, store and process "special categories" of more sensitive personal data (SPI), such as dietary requirements or personal disabilities. This will be done only and to the extent permitted by law.',
            "",
            "Events might be recorded, hence pictures and videos may be collected too; in such cases, you may be informed via a specific notice at the location of recording.",
            "",
            "This material may be used later by AzuWhat for further compatible purposes in accordance with the notices you receive.",
            "",
            "Also, during the course of the events, we may collect from you data about yourself, which we later may use to contact you again in order to receive feedback and/or provide further commercial information about AzuWhat; this may be done with your consent, wherever necessary.",
            "",
            "We may also obtain data from third parties including third party event organizers where the event is sponsored by AzuWhat. Organizers might provide the attendee list.",
            "",
            "In such cases, the privacy statement of those third parties to whom you provide your personal data will apply to you."
          ]
        },
        {
          heading: "To promote the AzuWhat brand, products, initiatives and values with marketing communications.",
          body: [
            "AzuWhat has a strong legitimate interest in promoting its brand, products, initiatives and values.",
            "",
            "In order to further such goals, we process personal data about our business contacts including existing and potential AzuWhat clients, third parties and intermediaries AzuWhat interacts with in the course of doing business.",
            "",
            "AzuWhat may collect details about you including name, contact details and other information such as your job title, employer, areas of business interest and other business details.",
            "",
            "We may process such data using software or platforms which allow us to manage our client relationships.",
            "",
            "We collect such data directly or indirectly from you, or from third parties, such as business partners, data brokers, social networks, marketing companies, and publicly available sources such as social media sites where lawful to do so.",
            "",
            "AzuWhat may also collect data from our email and calendar systems concerning interactions between AzuWhat associates and contacts or third parties."
          ]
        },
        {
          heading: "Social Listening",
          body: [
            "AzuWhat uses the services of a third party to monitor (primarily by key-word searches) and analyse statements, comments, opinions and similar interactions on social media channels about AzuWhat made by AzuWhat's customers, employees, followers, fans and others.",
            "",
            "AzuWhat has a legitimate interest to do so in order to identify and assess what is being said about our brand on social media, to understand sentiment, intent, mood, market trends and our stakeholders' needs, to improve our services and to protect our brand.",
            "",
            "We may collect publicly accessible data from social media networks and websites, including",
            "",
            "user IDs",
            "",
            "social network profile names and information",
            "",
            "social network communications"
          ]
        },
        {
          heading: "How we will share your personal data",
          body: [
            "We may share your data with third parties, including third-party service providers and other entities in the AzuWhat group.",
            "",
            "Please note, AzuWhat has not in the past, nor does it currently, under any circumstances sell your personal data to any third party.",
            "",
            "Further, AzuWhat does not share your personal data with third parties for any additional purpose unless required to fulfil a legal obligation or a legitimate business purpose where permitted by law."
          ]
        },
        {
          heading: "How we will keep your information safe",
          body: [
            "We have put in place appropriate technical, organizational and security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.",
            "",
            "We have put in place procedures to deal with any suspected data security breach and will notify you and any applicable regulator of a suspected breach where we are legally required to do so."
          ]
        },
        {
          heading: "How long we will keep your information",
          body: [
            "We will only retain your personal data for as long as necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal, accounting, or reporting requirements.",
            "",
            "In some circumstances we may anonymize your personal data so that it can no longer be associated with you, in which case we may use such information without further notice to you."
          ]
        },
        {
          heading: "How to contact us",
          body: [
            <>If you have a privacy concern, complaint or a question regarding this privacy statement, please direct it to the Head - Global Privacy Office of AzuWhat at <a href="mailto:contact@azumary.com" className="text-[#169a4d] hover:underline">contact@azumary.com</a> or contact us through the <Link to="/contact-us" className="text-[#169a4d] hover:underline">Contact us form</Link> on azuwhat.azumary.com or affiliate websites where you provided your Personal data indicating your concern in detail.</>
          ]
        },
        {
          heading: "Right to Withdraw Consent",
          body: [
            "In the limited circumstances and based on your country of residence; where you may have provided your consent to the collection, processing and transfer of your personal data for a specific purpose, you may have the right to withdraw your consent for that specific processing at any time.",
            "",
            <>To withdraw your consent, please contact us via <Link to="/contact-us" className="text-[#169a4d] hover:underline">Contact Us form</Link>.</>,
            "",
            "Once we have received notification that you have withdrawn your consent, we will no longer process your information for the purpose or purposes you originally agreed to, unless we have another legal basis for doing so."
          ]
        },
        {
          heading: "Our Commitment to Privacy",
          body: [
            <Link to="/privacy-policy-commitment" className="text-[#169a4d] hover:underline">Click here to read more</Link>
          ]
        },
        {
          heading: "Changes to this privacy notice",
          body: [
            "We reserve the right to update this privacy notice at any time, and we will provide you with a new privacy notice when we make any substantial updates.",
            "",
            "We may also notify you in other ways from time to time about the processing of your personal data."
          ]
        }
      ]}
    />
  );
};

export default PrivacyPolicy;
