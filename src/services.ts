const entries = [
 ["Managed cybersecurity","Around-the-clock monitoring and response for your network and devices.","24/7 security operations center (SOC)|Managed detection and response (MDR)|Endpoint detection and response (EDR)|Security event monitoring (SIEM)|Managed firewalls and network security|Vulnerability management","M12 2 21 6V11Q21 18 12 22Q3 18 3 11V6Z M8 12l3 3 5-6"],
 ["AI automation & agents","Local AI agents and hands-on training tailored to each department.","Department-specific pre-trained agents|Workforce AI training|Workflow automation and AI integrations|Chatbots and model fine-tuning","M12 2 22 8v9L12 22 2 17V8Z M2 8l10 6 10-6M12 14v8M7 5l10 6v8"],
 ["Microsoft security","Protection for Microsoft 365 accounts, email, files and devices.","Microsoft 365 security|Defender management|Entra ID security|Intune endpoint security|Sentinel management|Purview data protection","M2 2h8.5v8.5H2zM13.5 2H22v8.5h-8.5zM2 13.5h8.5V22H2zM13.5 13.5H22V22h-8.5z"],
 ["AI security & governance","Clear rules for how employees and AI agents access company data.","AI application security and risk assessments|Shadow AI detection|Data loss prevention|AI governance and acceptable use policies|AI-powered threat detection|Agent access and permissions","M5 10h14v12H5zM8 10V6a4 4 0 0 1 8 0v4M12 15v2"],
 ["Identity & data protection","Control access to sensitive files and recover after an attack.","Zero trust security|Privileged access management|Email security and phishing protection|Ransomware prevention, detection and recovery|Cloud security|Backup and disaster recovery","M15 9a6 6 0 1 1-4-6 6 6 0 0 1 4 6ZM13 13l9 9m-5-5 3-3m0 6 2-2"],
 ["Security consulting","Expert guidance on risk, compliance and incident readiness.","Cybersecurity risk assessments|Penetration testing|Compliance and security audits|Incident response|Virtual chief information security officer (vCISO)|Employee security awareness training","M4 2h11l5 5v15H4zM14 2v6h6M8 12h8M8 16h6"],
 ["Web & business applications","Websites, business software and reporting built around your operations.","Website and web application development|ERP solutions|SEO and answer engine optimization reporting|Shopify Email setup and automated workflows","M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18"]
]
const slugs = ['managed-cybersecurity','ai-automation','microsoft-security','ai-governance','identity-data','consulting','web-applications']
const examples = [
 ['A suspicious sign-in after hours','When a login comes from an unfamiliar location, our team checks the account history and device signals. If the account is compromised, we contain the session, review affected systems and document the response.'],
 ['An assistant for your support desk','We train a local agent on approved support guides. It retrieves the relevant procedure, drafts a reply and leaves the final decision with your staff. We then teach the team how to check its answers.'],
 ['A safer Microsoft 365 rollout','We review mailbox forwarding rules, administrator accounts and device access. Then we pilot sign-in policies with a small group before rolling them out across the business.'],
 ['A clear policy for AI tools','We identify which AI tools staff use, classify the data they handle and agree on which tasks need human review. We turn those decisions into permissions and practical staff guidance.'],
 ['A recovery plan you can test','We identify the files that keep your business running, restrict who can change them and test a restore from backup so your team knows what recovery involves.'],
 ['Preparing for a security audit','We map your current controls against the audit requirements, collect evidence and give each open risk an owner and a deadline. A virtual CISO can lead the follow-up.'],
 ['Connecting an online store to operations','We connect storefront forms to your business software, automate Shopify follow-up emails and set up reporting so your team can see where new enquiries come from.']
]
import {
 Radar, ScanSearch, MonitorCheck, ChartNoAxesCombined, BrickWall, ScanLine,
 Bot, GraduationCap, Workflow, MessagesSquare, MailCheck, ShieldCheck, Fingerprint,
 Laptop, Telescope, FileLock, ClipboardCheck, Eye, ShieldAlert, BookOpenCheck,
 BrainCircuit, KeyRound, LockKeyhole, UserCog, MailWarning, ShieldBan, Cloud,
 DatabaseBackup, ClipboardList, Crosshair, ListChecks, Siren, BriefcaseBusiness,
 Users, CodeXml, Boxes, Search, ShoppingBag
} from '@lucide/astro'

// Short menu summaries, delivery scope and a concrete example for each offering.
const offerings = [
 [
  ['soc',Radar,'Monitor security alerts around the clock.','Our security operations center reviews signals from your devices, network and cloud accounts day and night. Analysts check suspicious activity against normal usage, assign a priority and escalate incidents to the agreed contacts.','An unusual overnight sign-in triggers a review of recent device activity. The analyst checks for related alerts, contacts your on-call lead and records the evidence and recommended response.'],
  ['mdr',ScanSearch,'Investigate threats and coordinate containment.','Managed detection and response combines alert investigation with a response plan. We trace activity across systems and agree in advance which actions analysts can take.','When a compromised account sends unusual messages, the team checks the timeline, coordinates session revocation and reviews other accounts for related activity.'],
  ['edr',MonitorCheck,'Detect suspicious activity on work devices.','We configure endpoint monitoring on laptops, desktops and servers. We check coverage, review suspicious processes and agree on isolation and recovery procedures.','If a laptop starts changing hundreds of files, we review the process history and help isolate the device while preserving evidence.'],
  ['siem',ChartNoAxesCombined,'Connect events across systems in one view.','We collect relevant logs, align timestamps and configure rules that connect related events. We tune recurring alerts and prepare dashboards for your operations team.','A new administrator account and an unexpected policy change appear in one investigation timeline.'],
  ['firewalls',BrickWall,'Control traffic between networks and sites.','We document network boundaries, review firewall rules and plan changes with a rollback path. We check that permitted connections match business needs.','A guest network gets internet access while internal finance systems remain isolated.'],
  ['vulnerabilities',ScanLine,'Prioritize security fixes by business risk.','We maintain an inventory of covered assets, review known software issues and assign remediation priorities based on exposure and business impact.','A public-facing server moves ahead of an isolated test machine in the patch queue. After maintenance we verify the update.']
 ],
 [
  ['department-agents',Bot,'Build local assistants for specific teams.','We map one department’s workflow, select approved knowledge sources and configure a locally deployed agent with narrowly scoped access. Staff evaluate its answers before rollout.','A support agent drafts responses from internal product guides and cites the relevant passage for an employee to check.'],
  ['workforce-training',GraduationCap,'Teach staff to check and use AI outputs.','Practical workshops use tasks from your workplace. Staff practise writing requests, protecting confidential information and checking results against reliable sources.','The operations team turns anonymized meeting notes into an action list and verifies each owner and deadline.'],
  ['workflow-automation',Workflow,'Connect tools and automate repeat tasks.','We map triggers, approvals and exceptions before connecting your applications. Each workflow includes a way to flag failed steps for human review.','An incoming enquiry creates a CRM entry, routes it to the right team and prompts a follow-up if it stays unanswered.'],
  ['chatbots',MessagesSquare,'Adapt chatbots to your business knowledge.','We assemble approved answers, test retrieval and evaluate whether model fine-tuning would improve consistency. We design a handoff for questions the bot cannot resolve.','A customer gets a policy answer with a source link. A request for a special exception goes to a staff member.']
 ],
 [
  ['microsoft-365',MailCheck,'Protect company email, accounts and files.','We review tenant settings, mail flow, authentication and file sharing. A staged rollout lets teams check changes before wider adoption.','We identify external file links that no longer have a business owner and help staff replace them with restricted access.'],
  ['defender',ShieldCheck,'Manage Microsoft Defender protection.','We check device onboarding, configure protection policies and review Defender alerts. We track unhealthy devices and investigate recurring detections.','After a laptop rollout, a coverage report reveals devices that still need onboarding.'],
  ['entra-id',Fingerprint,'Manage sign-ins and identity policies.','We review administrator roles, authentication methods and conditional access in Microsoft Entra ID. We pilot changes and document recovery options.','A new sign-in policy is tested with one team before access requirements change across the company.'],
  ['intune',Laptop,'Set security policies for managed devices.','We configure enrollment, compliance and app protection policies in Microsoft Intune. We document how to handle lost devices and departing employees.','A replacement phone receives the required work apps and security settings during enrollment.'],
  ['sentinel',Telescope,'Run cloud security monitoring in Sentinel.','We configure Microsoft Sentinel data connectors, detection rules and incident workflows. We review signal quality and adjust collection to control unnecessary data volume.','Cloud sign-in and device events are grouped into a single incident for an analyst to review.'],
  ['purview',FileLock,'Classify files and manage sensitive data.','We identify sensitive information types, pilot labels and configure Microsoft Purview policies for sharing and retention.','A finance document receives a confidential label and a warning before an employee shares it outside the organization.']
 ],
 [
  ['ai-assessments',ClipboardCheck,'Review the risks of an AI application.','We map data flows, model access and connected actions. We document exposure, identify oversight gaps and recommend controls before launch.','A proposed HR assistant is limited to policy documents after a review finds it can also access personnel records.'],
  ['shadow-ai',Eye,'Identify unapproved AI tools at work.','We review available application usage reports and talk to teams about the tools they use. We identify where staff need a safer approved alternative.','A department using a personal transcription account moves to an approved workspace with defined retention settings.'],
  ['data-loss-prevention',ShieldAlert,'Keep restricted data out of AI prompts.','We identify sensitive data categories and configure warnings or restrictions for supported applications. We review exceptions with data owners.','An employee gets a warning when a draft prompt contains a customer identifier and can remove it before submission.'],
  ['ai-policies',BookOpenCheck,'Set clear rules for responsible AI use.','We define permitted tools, prohibited inputs, review requirements and approval steps. Staff receive short examples relevant to their department.','A marketing team can draft public copy with AI but needs an editor to verify product claims before publication.'],
  ['threat-detection',BrainCircuit,'Use AI to flag unusual security patterns.','We configure anomaly detection for relevant security signals and give analysts context for each finding. Human review helps tune thresholds and manage false alarms.','A sharp change in file access is compared with a scheduled migration before the team escalates it.'],
  ['agent-access',KeyRound,'Limit which actions an agent can take.','We assign agent identities, scope permissions and define which actions require approval. We record activity so owners can review and revoke access.','An accounts assistant can prepare a payment request but only a designated employee can release funds.']
 ],
 [
  ['zero-trust',LockKeyhole,'Verify access to each business resource.','We map important resources and review access based on identity, device health and task. We introduce narrower access in stages.','An employee can read the team wiki from a personal device while payroll requires a managed laptop.'],
  ['privileged-access',UserCog,'Control and review administrator rights.','We inventory privileged roles, remove unused grants and plan approval and expiry for elevated access. We document emergency access and review processes.','A technician receives administrator access for a maintenance window and the grant expires afterward.'],
  ['email-security',MailWarning,'Filter phishing and impersonation attempts.','We review sender authentication, anti-impersonation settings and reporting workflows. We help employees recognize and report suspicious messages.','An apparent supplier bank change is flagged for verification through a trusted contact before anyone acts.'],
  ['ransomware',ShieldBan,'Prepare for and respond to file encryption.','We assess endpoint protection, account privileges and backup isolation. We establish containment steps and rehearse recovery with system owners.','A recovery exercise checks whether a shared drive can be restored independently of affected administrator accounts.'],
  ['cloud-security',Cloud,'Review cloud permissions and exposure.','We review storage access, network boundaries, resource configuration and logging. We prioritize changes by the sensitivity of hosted data.','A storage review identifies an accidentally public folder and the owner confirms which users still need access.'],
  ['disaster-recovery',DatabaseBackup,'Test backups and restore critical systems.','We agree on recovery priorities and acceptable data loss, schedule backups and test restores. We document dependencies and recovery responsibilities.','A restore drill confirms which database and identity services must return before the ordering system can reopen.']
 ],
 [
  ['risk-assessments',ClipboardList,'Rank business risks and plan improvements.','We interview system owners, review existing safeguards and record key risks with business impact, proposed actions and owners.','A review finds that one administrator holds the only recovery information for a critical platform. A second authorized owner is assigned.'],
  ['penetration-testing',Crosshair,'Assess agreed systems under a defined scope.','We agree on written authorization, boundaries, timing and safety requirements. Findings are documented by business impact with remediation guidance and a follow-up review.','A product team receives a prioritized report before release and asks for verification after resolving the findings.'],
  ['compliance-audits',ListChecks,'Check controls against audit requirements.','We map relevant regulatory, customer or insurance requirements to existing controls and collect supporting evidence. We identify missing records and assign next steps.','Before an insurance renewal, the team gathers evidence of device protection, access reviews and recent restore tests.'],
  ['incident-response',Siren,'Coordinate containment and recovery.','We establish who makes decisions, preserve relevant records and coordinate recovery with your technical team. A follow-up review captures lessons and assigns improvements.','After an email compromise, the response team reviews affected mailboxes, coordinates account recovery and documents the incident timeline.'],
  ['virtual-ciso',BriefcaseBusiness,'Get part-time security leadership.','A virtual chief information security officer aligns security priorities with business goals. We prepare a roadmap, advise on investment and report risks to leadership.','Before expanding into a new market, leadership reviews security obligations and agrees on a funded plan for the next quarter.'],
  ['security-awareness',Users,'Help staff recognize and report risks.','We tailor training to the messages, devices and information staff handle. Sessions include reporting steps and exercises for common workplace decisions.','Finance staff practise verifying an urgent invoice request through an independent channel.']
 ],
 [
  ['web-development',CodeXml,'Build responsive sites and web applications.','We plan the content and user journeys, prototype key screens and develop responsive pages. We test forms, navigation and accessibility before handover.','A service business replaces a shared enquiry inbox with a website form and a dashboard for assigning requests.'],
  ['erp',Boxes,'Connect business records and operations.','We map processes across teams, define data ownership and plan integrations with enterprise resource planning software. We pilot workflows before migrating records.','A confirmed order updates stock availability and gives the finance team the information needed to invoice the customer.'],
  ['seo-aeo',Search,'Track search and answer engine visibility.','We review search performance, page structure and how content answers customer questions. Reports highlight gaps and recommend updates to measure over time.','A report identifies a common buyer question missing from a service page and tracks search traffic after the answer is added.'],
  ['shopify-email',ShoppingBag,'Automate emails across the customer journey.','We configure Shopify Email templates, audience segments and workflow triggers. We check consent settings, timing and links before launch.','A new subscriber receives a welcome email while existing customers receive relevant follow-ups based on purchase history.']
 ]
] as const
export const services = entries.map(([title,desc,list,path],i)=>{
 const slug=slugs[i],url='/services/'+slug+'/'
 const names=list.split('|')
 if(names.length!==offerings[i].length)throw Error('Service details missing for '+title)
 const items=offerings[i].map(([id,Icon,summary,scope,example],j)=>({
   title:names[j],slug:id,url:url+id+'/',Icon,summary,scope,example
 }))
 return {title,desc,items,path,url,slug,example:examples[i]}
})
