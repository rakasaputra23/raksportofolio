import { projectsId } from "@/data/projectsId";

export type Feature = { title: string; description: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  featured: boolean;
  // ---- Detail halaman proyek (semua opsional: bagian yang kosong otomatis disembunyikan) ----
  role?: string;
  timeline?: string;  
  overview?: string;
  problem?: string;
  features?: Feature[];
  contributions?: string[];
  challenges?: string[];
  learnings?: string[];
  // Satu link tujuan proyek (GitHub, demo, Play Store, dll). Kosongkan jika belum ada.
  link?: string;
  // Teks tombol, default "Visit Project". Contoh: "View on GitHub".
  linkLabel?: string;
  // Caption untuk screenshot 1..4 (file: public/images/projects/<slug>/1.png .. 4.png)
  screenshotCaptions?: string[];
  // Jumlah screenshot jika bukan 4
  screenshotCount?: number;
};

export const SCREENSHOT_COUNT = 4;

// Terjemahan Bahasa Indonesia ada di data/projectsId.ts (field yang kosong memakai teks Inggris).
export function localize(project: Project, lang: "en" | "id"): Project {
  if (lang === "en") return project;
  return { ...project, ...(projectsId[project.slug] ?? {}) };
}

// Ubah `featured` untuk menentukan proyek yang tampil di homepage.
// Teks adalah DRAF — silakan ganti. Isi field yang kosong untuk memunculkan bagiannya di halaman detail.
export const projects: Project[] = [
  {
    slug: "stj-tracker",
    title: "STJ Tracker",
    category: "Mobile · Web · Real-time · Final Project",
    summary:
      "A bus trip monitoring system with live GPS tracking, arrival estimates (ETA), and seat availability, made of a passenger app, a crew app, and an admin dashboard.",
    stack: ["Kotlin", "Jetpack Compose", "Laravel", "React", "MySQL", "Firebase", "Google Maps", "REST API"],
    featured: true,
    role: "Full-stack & Android Developer (solo project)",
    timeline: "2026 · Diploma III final project",
    overview:
      "STJ Tracker is an integrated trip monitoring system for PO Sudiro Tungga Jaya, an intercity bus operator, and the subject of my Diploma III final project. It has three modules: an Android app for passengers, an Android app for bus crews, and a web dashboard for administrators. It uses a hybrid database: Firebase Realtime Database carries live location and occupancy data, while MySQL, served through a Laravel REST API, holds the master data. The crew's smartphone GPS is sent to Firebase about every 5 seconds and drawn on Google Maps, so passengers and operators see where a bus is, when it will arrive, and how many seats are left.",
    link: "https://adminstjtracker.my.id",
    linkLabel: "View project",
    problem:
      "The operator's existing hardware GPS trackers only show a bus's position to management and are not connected to cabin data such as passenger count. Passengers cannot see where their bus is, when it will arrive, or how many seats remain, and management has no single view that joins position and occupancy while a bus is still on the road.",
    features: [
      {
        title: "Live GPS tracking",
        description:
          "The crew app broadcasts GPS coordinates and speed to Firebase Realtime Database roughly every 5 seconds. The dashboard and passenger app render the bus on Google Maps in real time.",
      },
      {
        title: "ETA and seat availability",
        description:
          "Passengers see the estimated arrival time, remaining seats, and speed of a selected bus. ETA uses the remaining road distance from the Google Directions API and the bus's current speed (t = s / v). Occupancy is updated by the crew.",
      },
      {
        title: "Crew app (STJ Kru Tracker)",
        description:
          "Crew log in with a driver ID, choose a bus and route, start and end a trip, set traffic status (smooth, congested, breakdown), and adjust the passenger count with + and − buttons. A trip summary report is shown when the trip ends.",
      },
      {
        title: "Passenger app",
        description:
          "A login-free map where passengers search buses by name, plate number, route, or class, then tap a marker to see ETA, seat availability, and speed.",
      },
      {
        title: "Admin dashboard",
        description:
          "A Laravel web dashboard to manage buses, routes, fares, crew accounts, and users, watch active buses on a live map, and review trip history and revenue reports.",
      },
    ],
    contributions: [
      "Built the whole system alone: database design, REST API, web dashboard, and both Android apps.",
      "Designed the hybrid database: Firebase Realtime Database for location and occupancy, MySQL for master data and the archive of completed trips (including the GPS track of each trip).",
      "Built the Laravel admin dashboard and the token-secured REST API that the crew app uses for login and trip preparation, with Bcrypt-hashed passwords.",
      "Developed the crew and passenger Android apps in Kotlin, with GPS broadcasting, live map rendering, and the ETA feature.",
      "Tested all 15 functional requirements with Black Box Testing (all passed) and measured update interval, sync latency, and ETA accuracy.",
      "Deployed the dashboard to a VPS with its own domain and HTTPS, and prepared the signed Android App Bundle of the passenger app for Google Play internal testing.",
    ],
    challenges: [
      "Location updates depend on the crew phone's mobile signal: 94% of updates arrived within 5–10 seconds, with one 13-second gap on an unstable connection.",
      "ETA based on instantaneous speed is thrown off when a bus briefly stops. One test point was off by +6 minutes, although the average error was 1.57 minutes (limit: 5 minutes).",
      "Occupancy is entered manually by the crew, since the system uses no passenger-counting sensor.",
    ],
    learnings: [
      "A hybrid database works well: Firebase for fast real-time data (average sync latency 1.58 seconds against a 3-second target) and MySQL as the single source of truth.",
      "Real-time systems are only as reliable as the network on the device sending the data, so edge cases need testing in the field, not just in the lab.",
      "Instantaneous speed is a weak input for ETA. A moving average would be steadier.",
    ],
    screenshotCaptions: [
      "Login Admin",
      "Route monitoring",
      "Crew app",
      "Passenger app",
    ],
  },
  {
    slug: "kasbon-online",
    title: "Kasbon Online",
    category: "Web Application · Internship",
    summary:
      "A web-based cash advance (kasbon) system with a business trip order (SPPD) module, multi-level approval, and automatic PDF documents, built during my internship.",
    stack: ["Laravel", "PHP", "MySQL", "AdminLTE 3", "DataTables", "DOMPDF"],
    featured: true,
    role: "Developer (Internship)",
    timeline: "Jul — Dec 2025",
    overview:
      "Kasbon Online is an internal web application at PT INKA Multi Solusi, built in the HR and Risk Management (IT) division. I worked on its SPPD (Surat Perintah Perjalanan Dinas, business trip order) module, which digitizes the whole process: an employee submits a trip with an optional cash advance, the request goes through 5 or 6 approval levels that follow the company's job hierarchy, and the system produces official PDF documents with QR code signatures. Notifications go out by email and a WhatsApp (wa.me) pop-up. The system was in a month-long user acceptance test at the end of the internship, ahead of an official release planned for early 2026.",
    problem:
      "Business trip orders were still filled out on paper and needed wet signatures from officials who are often away from the office, so documents got stuck and employees risked leaving without a valid order. Trip costs were calculated by hand against lumpsum rates that vary by job grade and destination, which invited calculation errors.",
    features: [
      {
        title: "SPPD with optional kasbon",
        description:
          "One form for trip details, participants, and per-diem costs, with an \"Include Kasbon\" option. Costs are calculated automatically from job group and destination, with multi-currency support (Rupiah, Dollar, Yen, Euro, Ringgit) and file attachments.",
      },
      {
        title: "Multi-level approval",
        description:
          "Approval follows the organization's job hierarchy across 5 or 6 levels. The Finance Division Head decides whether a request goes to a Director or straight to the Cashier. The budget staff level records a budget disposition (available, used, and remaining funds).",
      },
      {
        title: "Email and WhatsApp notifications",
        description:
          "Event-driven emails sent through a queue at every step (submitted, forwarded, approved, rejected, fully approved), plus a pop-up that opens a pre-written WhatsApp message to the right approver.",
      },
      {
        title: "PDF documents with QR signatures",
        description:
          "Generates the SPPD form, per-diem cost breakdown, and kasbon form as A4 PDFs. A QR code for each approver and participant links to a verification page, and a numbered document ID like 001/SPPD/X/2025 is assigned automatically.",
      },
      {
        title: "Employee data integration",
        description:
          "Looks up employees by NIP or name from the company's separate e-office database, so every request is tied to valid employee data.",
      },
      {
        title: "Dashboard, reports, and fund receipt",
        description:
          "Server-side DataTables with status, period, and kasbon filters, a dashboard of approval statistics, and reports with attachment download. After final approval, the requester confirms they received the funds.",
      },
    ],
    contributions: [
      "Designed the relational database for SPPD, participants, per-diem and kasbon details, the approval log, and the master data for rates and currencies.",
      "Built the approval engine in Laravel, with dynamic routing between 5 and 6 levels, a dual-role approval level (Director or Cashier), and permission-based access control.",
      "Implemented email notifications with Laravel events and queues, and the WhatsApp (wa.me) pop-up with recipient selection.",
      "Built PDF generation with DOMPDF and QR code digital signatures, automatic document numbering that is safe under concurrent requests, and the DataTables dashboard on AdminLTE 3.",
      "Tested the full approval flow, permissions, and PDF output, fixed bugs such as stale approval logs before routing, and ran a month of UAT with the field supervisor, the IT team, and users from several divisions.",
    ],
    challenges: [
      "The real approval process was far more complex than the field supervisor's verbal description, and its 5–6 level dynamic routing forced fundamental changes to the program logic.",
      "Many revisions from users and the client, such as moving fields between approval levels, removing date fields, and adding editable kasbon details.",
      "Users were not used to a complex digital system, so I had to keep the interface simple while the logic behind it stayed complicated.",
    ],
    learnings: [
      "Iterative work driven by feedback and regular demos kept the system aligned with the real business flow and the job hierarchy.",
      "Real user acceptance testing surfaces requirements that a spec never captures.",
      "Complex business rules call for careful design of data and permissions from the start.",
    ],
    screenshotCaptions: [
      "Login page",
      "Dashboard",
      "SPPD form",
      "Approval and PDF",
    ],
  },
  {
    slug: "customer-complaint",
    title: "Customer Complaint System",
    category: "Web Application · Freelance",
    summary:
      "A Laravel + Filament platform where customers submit, track, and resolve product complaints with investigation, corrective-action, and multi-level approval workflows.",
    stack: ["Laravel 13", "Filament", "MySQL", "PDF/QR Verification"],
    featured: true,
    role: "Freelance Full-Stack Developer",
    timeline: "Aug 2026",
    overview:
      "The Customer Complaint System is a freelance project I received through an employee of PT INKA Multi Solusi, built with Laravel 13 and Filament, split into a Customer panel and an Admin panel. A customer submits a complaint with product details and supporting attachments; the admin team then investigates, records corrective actions, and routes the case through a structured approval process before the customer confirms the resolution. Every closed complaint produces a PDF report with a QR-coded verification signature.",
    problem:
      "Customer complaints about delivered products were being tracked informally, with no single record of a complaint's investigation, the corrective action taken, or who had signed off on closing it. There was no structured way to make sure every stage — investigation, repair, and multi-department approval — was actually completed and documented before a complaint was marked resolved, and no way for a customer to formally confirm the outcome.",
    features: [
      {
        title: "Customer complaint submission",
        description:
          "Customers submit product details, contract number, and one or more complaint items (product number, component/unit, and a description), each required field enforced so a complaint can't be filed incomplete, plus mandatory supporting attachments.",
      },
      {
        title: "Admin investigation workflow",
        description:
          "Admins log investigation details (warranty period, project reference, investigator) and findings, each step requiring its own notes and attachments before moving forward.",
      },
      {
        title: "Corrective action tracking",
        description:
          "A dedicated step records the root cause and the corrective action taken, who carried it out, and supporting evidence, creating a clear before/after trail for each complaint.",
      },
      {
        title: "Multi-department approval & closure",
        description:
          "Closing a complaint requires sign-off across departments (quality control, engineering, commercial) before it's sent back to the customer for final confirmation.",
      },
      {
        title: "Customer approve/reject with revision loop",
        description:
          "The customer can approve the resolution to close the case, or reject it with notes and attachments explaining why. A rejection automatically opens a new, linked revision case carrying over the relevant data, so admins pick up exactly where the original left off instead of starting from scratch — while the revision case closes out through the system once action is retaken, instead of re-entering an unbounded approve/reject loop.",
      },
      {
        title: "PDF reports with QR verification",
        description:
          "Every closed complaint generates a formal PDF report, with a QR code for verifying the document's authenticity.",
      },
    ],
    contributions: [
      "Designed the database schema linking complaints, investigation records, corrective actions, approvals, attachments, and the original-to-revision complaint relationship.",
      "Built both Filament panels (Customer and Admin) covering submission, investigation, corrective action, multi-department approval, and closure.",
      "Implemented the reject-and-revise flow: automatic creation of a linked revision complaint on customer rejection, carrying over relevant prior data and surfacing the previous rejection reason to admins.",
      "Enforced required fields and mandatory attachments across every stage of the flow, from initial submission through final approval.",
      "Built PDF report generation with QR code verification for closed complaints.",
    ],
    challenges: [
      "The original flow allowed a complaint to be rejected, revised, and sent back for approval indefinitely, with no stopping condition — had to redesign the revision path so a revised complaint closes out automatically instead of looping back through customer approval again.",
      "Keeping admins oriented when picking up a revision case, since the rejection context (who rejected it, why, and with what evidence) originally lived only on the old, already-closed complaint record.",
      "Making nearly every field across two panels and several multi-step forms mandatory without the forms becoming error-prone or confusing to fill out in order.",
    ],
    learnings: [
      "A workflow with a reject-and-retry loop needs an explicit exit condition designed in from the start, or it will eventually surface as an infinite cycle once it meets real usage.",
      "Carrying context forward (like a prior rejection reason) across linked records matters as much as the workflow logic itself — without it, the next person in the flow is working blind.",
      "Incremental, review-before-execute changes work well on a live business workflow: analyzing the exact behavior change before touching code avoided breaking the parts of the flow that already matched how the company actually operates.",
    ],
    screenshotCaptions: ["Login User", "Dashboard User", "Login Admin", "Dashboard Admin"],
  },
  {
    slug: "food-ordering-ims",
    title: "Food Ordering Management System",
    category: "Web Application · Collaboration",
    summary:
      "A food ordering management system with multi-role permissions, built in collaboration with a fellow intern.",
    stack: ["Laravel", "Vite", "React", "shadcn/ui", "MySQL"],
    featured: false,
    role: "Full-Stack Developer (Collaboration)",
    timeline: "Jan — Feb 2026",
    overview:
      "A food ordering management system built together with a fellow intern: a decoupled Laravel backend paired with a separate Vite + React frontend built on shadcn/ui. The system handles multiple roles — including vendors — each with their own scoped access and permissions.",
    problem:
      "Food ordering records were still being managed manually in spreadsheets, with no system behind the process — data entry, tracking, and reporting all depended on someone keeping the spreadsheet up to date by hand.",
    features: [
      {
        title: "Multi-role access with vendor accounts",
        description:
          "Different user roles, including vendors, each scoped to their own permissions within the system.",
      },
      {
        title: "Automatic spreadsheet export",
        description:
          "Generates spreadsheet reports automatically from system data, formatted to match the company's existing template, replacing manual spreadsheet upkeep.",
      },
    ],
    contributions: [
      "Worked on the multi-role permission system covering different user types, including vendors.",
      "Diagnosed and fixed a vendor export permission issue that was letting the wrong role access export functionality.",
    ],
    challenges: [
      "Getting the automatically generated spreadsheet export to match the company's existing template exactly, so the output could replace the manual spreadsheet without disrupting how the data was already being read and used.",
    ],
    learnings: [
      "Working with a decoupled architecture — a Laravel backend separate from a Vite + React frontend built on shadcn/ui — rather than a tied-together Inertia setup.",
    ],
    screenshotCaptions: ["Login", "Dashboard Admin", "Verifikasi Pesanan", "Export Excel"],
  },
  {
    slug: "monitoring-gudang",
    title: "Warehouse Monitoring System",
    category: "IoT · Coursework",
    summary:
      "An ESP32-based warehouse monitoring system that reads temperature, humidity, gas level, and motion, stores the data in Firebase, and raises warnings through Telegram.",
    stack: ["ESP32", "C++", "DHT22", "MQ-9", "PIR Sensor", "Firebase", "JavaScript", "Tailwind CSS", "Chart.js", "Telegram"],
    featured: false,
    role: "Student (Internet of Things final exam)",
    timeline: "2025",
    overview:
      "The final exam project for the Internet of Things class. An ESP32 reads a DHT22, an MQ-9, and a PIR sensor every few seconds and sends the readings and warehouse status to Firebase Realtime Database over WiFi. Warning messages are delivered to a Telegram bot.",
    features: [
      { title: "Real-time web dashboard", description: "Live sensor cards, warehouse status, temperature and humidity charts, and an activity log read from Firebase." },
      { title: "Temperature and humidity", description: "A DHT22 sensor tracks conditions and flags high temperature or humidity." },
      { title: "Gas level", description: "An MQ-9 sensor reads the gas level in the storage area." },
      { title: "Motion detection", description: "A PIR sensor reports activity inside the warehouse." },
      { title: "Telegram warnings", description: "Warning messages include the sensor readings and the current status." },
    ],
    screenshotCaptions: ["Web dashboard", "System overview"],
    screenshotCount: 2,
  },
  {
    slug: "hotspot-server",
    title: "WiFi Hotspot Server",
    category: "Networking · Coursework",
    summary:
      "A voucher-based WiFi hotspot built on a MikroTik router and managed through phpNuxBill, from network setup to speed-tested customer packages.",
    stack: ["MikroTik", "Winbox", "phpNuxBill", "PHP", "MySQL", "XAMPP", "DHCP", "NAT"],
    featured: false,
    role: "Student (Computer Networks 2 final exam)",
    timeline: "Dec 2024",
    overview:
      "The final exam project for the Computer Networks 2 class. I set up a MikroTik router as a hotspot that asks for a username and password, and used phpNuxBill, an open-source billing system, to manage customers, bandwidth plans, and vouchers. phpNuxBill and its database template are not my own work; the project is how I configured and connected the whole system.",
    features: [
      { title: "MikroTik hotspot", description: "Internet comes in through ether1 by DHCP client, the laptop connects on ether2, and wlan1 runs as an access point with its own SSID and a hotspot login page." },
      { title: "Network setup", description: "Separate IP addresses for each interface, NAT with masquerade so local devices can reach the internet, a DHCP address pool, and DNS servers for clients." },
      { title: "Billing server", description: "phpNuxBill runs on XAMPP (Apache and MySQL) with its own database, and the MikroTik router is registered in it so both work together." },
      { title: "Plans and customers", description: "A customer account, a bandwidth plan, and a hotspot package with price, validity, and shared users, then a recharge to activate the voucher." },
      { title: "Speed test", description: "The WiFi is tested after login to check that download and upload match the chosen package." },
    ],
    contributions: [
      "Configured the MikroTik router with Winbox: DHCP client, wireless access point, IP addresses, NAT, and the hotspot setup.",
      "Installed phpNuxBill on XAMPP, created the MySQL database, and connected the router to it.",
      "Created the customer, bandwidth plan, and hotspot package, recharged the account, and tested the login and speed.",
    ],
    learnings: [
      "How a hotspot login, NAT, DHCP, and DNS fit together on one router.",
      "How a billing system controls access on a MikroTik router through the router API.",
    ],
    screenshotCaptions: ["phpNuxBill dashboard", "Hotspot plan setup", "MikroTik hotspot login page", "Speed test result"],
    screenshotCount: 4,
  },
  {
    slug: "proxmox-cloud",
    title: "Proxmox Cloud Cluster",
    category: "Cloud Computing · Coursework",
    summary:
      "A two-node Proxmox VE high-availability cluster with shared NFS storage on CentOS 7, built step by step on VirtualBox.",
    stack: ["Proxmox VE", "VirtualBox", "CentOS", "NFS", "Linux", "Virtualization", "Clustering"],
    featured: false,
    role: "Student (Cloud Computing practicum)",
    timeline: "2026",
    overview:
      "A set of three practicums for the Cloud Computing class, combined into one small private cloud. I installed Proxmox VE, cloned it into a second node and joined both nodes into a cluster, then built a CentOS 7 server that shares storage over NFS so every node in the cluster can use it. Everything runs as virtual machines on VirtualBox.",
    features: [
      { title: "Proxmox VE installation", description: "Proxmox VE 8.0 installed in a VirtualBox virtual machine with a fixed management IP, gateway, and DNS, then opened through its web interface." },
      { title: "Second node by cloning", description: "A full clone of the first node, with a new hostname, IP address, and network interface, and the old host entry removed so the second node has its own identity." },
      { title: "Cluster", description: "A cluster created on the first node, and the second node joined with the join information, so both are managed from one place." },
      { title: "NFS storage server", description: "CentOS 7 with a static IP, the NFS and RPC services, open firewall ports, and a shared directory exported to the cluster network." },
      { title: "Shared storage in Proxmox", description: "The NFS share added at the Datacenter level so every node can store disk images, ISOs, backups, and containers on it." },
    ],
    contributions: [
      "Installed Proxmox VE and set up the virtual machine resources and network.",
      "Cloned the node and reconfigured the hostname, IP, and host entries from the command line.",
      "Created the cluster and joined the second node to it.",
      "Built the CentOS 7 NFS server and attached it to the cluster as shared storage.",
    ],
    learnings: [
      "How virtualization, clustering, and shared storage work together in a private cloud.",
      "Why each node needs its own hostname and IP before joining a cluster.",
    ],
    screenshotCaptions: ["Proxmox VE installer", "Virtual machines in VirtualBox", "Proxmox web console", "Two-node cluster"],
    screenshotCount: 4,
  },
  {
    slug: "house-price-prediction",
    title: "House Price Prediction",
    category: "Machine Learning · Coursework",
    summary:
      "A Streamlit web app that predicts house prices in Tebet, South Jakarta from building size, land size, rooms, and garage, using linear regression on about a thousand listings.",
    stack: ["Python", "Streamlit", "scikit-learn", "pandas", "NumPy", "Matplotlib", "Seaborn"],
    featured: false,
    role: "Student (Intelligent Systems final exam)",
    timeline: "Dec 2024",
    overview:
      "The final exam project for the Intelligent Systems class. I took a dataset of 1,010 house listings in Tebet, South Jakarta, cleaned and studied it, trained a linear regression model, and put everything into a multi-page Streamlit app where anyone can enter a house's features and get an estimated price.",
    features: [
      { title: "Price prediction", description: "Sliders for building area, land area, bedrooms, bathrooms, and garages, and a button that shows the estimated price in millions of rupiah." },
      { title: "Data analysis", description: "A view of the dataset after cleaning, with prices converted to millions and each house labeled cheap, medium, or expensive by quartile." },
      { title: "Model evaluation", description: "MAE, MSE, and R2 score on both training and test data, so the quality of the model is visible in the app." },
      { title: "Insights", description: "A price distribution chart and a correlation heatmap that show how each feature relates to the price." },
      { title: "Explanation page", description: "A home page that explains the goal, the dataset, the preprocessing, and the method in plain language." },
    ],
    contributions: [
      "Prepared the dataset: renamed columns, dropped unused ones, and converted prices to millions.",
      "Trained and saved a linear regression model with an 80/20 train and test split.",
      "Built the Streamlit app with navigation, prediction sliders, charts, and evaluation pages.",
    ],
    challenges: [
      "House prices are heavily skewed, with a few very expensive listings, so a simple linear model fits typical houses better than luxury ones.",
    ],
    learnings: [
      "The full machine learning flow, from raw data to a model people can use in a browser.",
      "How to read evaluation metrics and what they say about a model's limits.",
    ],
    screenshotCaptions: ["Price prediction", "Price distribution", "Dataset view", "Model evaluation"],
    screenshotCount: 4,
  },
  {
    slug: "executive-dashboard",
    title: "Executive Dashboard",
    category: "Web Application · Project",
    summary:
      "A dashboard builder where Excel data is imported and turned into configurable chart widgets, with XLSX and CSV export.",
    stack: ["Laravel 13", "React", "shadcn/ui", "Tailwind CSS", "Laravel Excel", "SheetJS"],
    featured: false,
    role: "Full-Stack Developer",
    timeline: "2026",
    overview:
      "Executive Dashboard is a web application I built on my own for turning spreadsheet data into a dashboard. A user imports an Excel file, picks the columns to use, and builds the dashboard from chart widgets without writing any code. The backend runs on Laravel 13 and the interface is a React app built with shadcn/ui.",
    features: [
      { title: "Excel import", description: "Upload an Excel file and keep the import history, with every row stored for the dashboard to read." },
      { title: "Configurable chart widgets", description: "Scorecard, bar chart, and pie chart widgets, each set up from the imported columns." },
      { title: "Chart-type-first builder", description: "The builder starts by choosing the chart type, then guides the user through the fields it needs, with an Excel-style column selector." },
      { title: "Export", description: "Export the data and results to XLSX or CSV." },
      { title: "Indonesian number formatting", description: "Numbers and currency follow the Indonesian format, so figures read the way local users expect." },
    ],
    contributions: [
      "Built the Laravel backend for authentication, Excel import, and import history.",
      "Rewrote the dashboard builder as a modular React interface with the chart-type-first flow and custom column selector.",
      "Implemented the chart widgets and the XLSX and CSV export.",
    ],
    screenshotCaptions: ["Dashboard with live charts", "Excel import", "Chart builder"],
    screenshotCount: 3,
  },
  {
    slug: "dapur-malika",
    title: "Dapur Malika",
    category: "Web Application · Coursework",
    summary:
      "A company profile website for a catering business with a menu, gallery, contact form, an admin panel, and direct ordering through WhatsApp.",
    stack: ["Laravel", "PHP", "MySQL", "Vite", "Blade"],
    featured: false,
    role: "Full-Stack Developer",
    timeline: "Mar — Apr 2025",
    overview:
      "Dapur Malika was my project for the IT Project course, where each student had to find a real client on their own. I found a catering business and built its company profile website as the full-stack developer. Visitors browse the menu and gallery and place an order directly through WhatsApp, while the owner manages everything from an admin panel.",
    problem:
      "The catering business had no website of its own, so customers could not see its menu and photos in one place, and orders came in through scattered messages.",
    features: [
      { title: "Public pages", description: "Home, menu, gallery, about, and contact pages that present the business." },
      { title: "Direct ordering through WhatsApp", description: "A customer picks items from the menu and the site opens a pre-written WhatsApp message with the order." },
      { title: "Menu with categories", description: "Menu items are grouped by category, with a flag for popular dishes." },
      { title: "Admin panel", description: "Secure login with password reset, a dashboard, profile management, and create, edit, and delete for the menu and the gallery." },
      { title: "Contact form", description: "Visitors can send a message to the owner from the contact page." },
    ],
    contributions: [
      "Found the client myself and gathered the requirements.",
      "Designed the database and built the Laravel backend and the admin panel.",
      "Built the public pages and the WhatsApp ordering flow.",
    ],
    screenshotCaptions: ["Home page", "About page", "Mobile view"],
    screenshotCount: 3,
  },
  {
    slug: "bom-online",
    title: "BOM Online",
    category: "Web Application · Internship",
    summary:
      "A Bill of Material management system with master data, two-level approval, and PDF reports, built during the first two months of my internship.",
    stack: ["Laravel", "PHP", "MySQL", "DataTables", "DOMPDF"],
    featured: false,
    role: "Developer (Internship)",
    timeline: "Jul — Aug 2025",
    overview:
      "BOM Online was my first project at PT INKA Multi Solusi, built during the first two months of the internship. It is a web application for creating and managing a Bill of Material (BOM): the list of materials a project needs. The project was not put into use before the internship ended, and I carried what I learned into Kasbon Online.",
    features: [
      { title: "Bill of Material management", description: "Create a BOM with an automatic document number, a project, a revision, a document type, and a list of materials." },
      { title: "Master data", description: "Maintain material codes, units of measure, projects, revisions, and document types." },
      { title: "Two-level approval", description: "A BOM is submitted, then approved or rejected at two levels, each with its own note." },
      { title: "PDF reports and QR codes", description: "Generate BOM reports as PDF, with a QR code for each user." },
      { title: "Access control", description: "User groups and permissions decide which pages and actions each user can use, plus password reset by email." },
    ],
    contributions: [
      "Built the Laravel application: master data, BOM creation, and the approval flow.",
      "Implemented the user group and permission system with DataTables for the data lists.",
      "Generated the PDF reports with DOMPDF.",
    ],
    screenshotCaptions: ["BOM list and status", "Create a BOM", "BOM detail and approval history"],
    screenshotCount: 3,
  },
  {
    slug: "mawmaw-donut",
    title: "MawMaw Donut",
    category: "Web Application · Project",
    summary:
      "A donut shop website with a product catalog and a Filament admin panel. My first Laravel project, built to try out Filament.",
    stack: ["Laravel 12", "Filament 3", "PHP", "Blade", "MySQL"],
    featured: false,
    role: "Developer (Personal Project)",
    timeline: "Apr 2026",
    link: "https://github.com/rakasaputra23/mawmawdonut",
    linkLabel: "View on GitHub",
    overview:
      "MawMaw Donut is a personal project: a single-page website for a donut shop, with a catalog the owner can manage without touching code. It was my first Laravel web app and my first time using Filament, so I used it to learn how an admin panel fits around a public site. The shop has a Home, About, Product Catalog, and Contact section, and every order button leads to WhatsApp.",
    features: [
      { title: "Public one-page site", description: "Hero, About Us, Product Catalog, and Contact sections on one scrolling page, with a WhatsApp button in the navbar and hero." },
      { title: "Catalog by category", description: "Active products are grouped under their category, each with a photo, price, and short description." },
      { title: "Filament admin panel", description: "A login-protected panel at /admin to manage categories, products, and admin accounts, with search, filters, and image upload." },
      { title: "Editable company profile", description: "Shop name, tagline, About text, and contact details live in one config file, so they can be updated in one place." },
    ],
    contributions: [
      "Designed the database for categories, products, and admins, and built the Laravel models and relations.",
      "Built the Filament resources for categories, products, and admin accounts, plus the dashboard widgets.",
      "Built the public one-page site in Blade and connected the catalog to the database.",
    ],
    screenshotCaptions: ["Home page", "Product catalog by category", "Filament product management"],
    screenshotCount: 3,
  },
  {
    slug: "sunday-date",
    title: "Sunday Date",
    category: "Web Application · Project",
    summary:
      "A mobile-first web invitation that asks someone special out and walks them through the day's schedule, step by step.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    featured: false,
    role: "Developer (Personal Project)",
    timeline: "Jun 2026",
    link: "https://github.com/rakasaputra23/sunday-date",
    linkLabel: "View on GitHub",
    overview:
      "Sunday Date is a personal project: an invitation website for someone dear to me, with the plan for the day laid out as a schedule. Instead of a plain message, the invitation opens as a short story you tap through, from the opening, to the question, to the morning and evening plans, and a closing note. All text, dates, and schedule items come from one config file, so the same site can be reused for another invitation.",
    features: [
      { title: "Step-by-step invitation", description: "Six animated steps, from the opening and the question to the two schedule parts, a personal note, and the closing, with progress dots." },
      { title: "Day schedule", description: "The day is split into a morning and an evening part, each shown as a timeline with times, titles, and short descriptions." },
      { title: "Playful question", description: "The invitation asks a yes or no question, where the 'no' button keeps moving away from the finger or cursor." },
      { title: "Countdown and QR code", description: "A countdown to the date and a QR code that links to the invitation, with floating-heart animations." },
      { title: "One config file", description: "Names, date, schedule, and messages all live in one file, so changing the content needs no code changes elsewhere." },
    ],
    contributions: [
      "Designed the invitation flow and the mobile-first interface.",
      "Built the step components, transitions, and animations in React and Tailwind CSS.",
      "Moved all content into a typed config file so it can be edited in one place.",
    ],
    screenshotCaptions: ["Opening and the morning schedule", "Morning and evening schedule"],
    screenshotCount: 2,
  },
  {
    slug: "iphoneauvers",
    title: "iPhone AU Viewer",
    category: "Web Application · Project",
    summary:
      "A web page that looks and behaves like an iPhone, built to read AU (alternate universe) stories as if they were real messages.",
    stack: ["Next.js", "React", "JavaScript", "CSS"],
    featured: false,
    role: "Developer (Personal Project)",
    timeline: "Oct 2026",
    link: "https://github.com/rakasaputra23/iphoneauvers",
    linkLabel: "View on GitHub",
    overview:
      "I enjoy reading AU stories, which are usually told as chat messages. This project is my attempt to make them feel real: the page is a working iPhone, with a lock screen, a passcode, a home screen, and a WhatsApp-style chat where the story plays out. The whole story sits in one editable block, so a different story only needs different text.",
    features: [
      { title: "Lock screen and passcode", description: "A lock screen with the date, time, weather, and notifications. Swipe up, enter the passcode, and the home screen opens." },
      { title: "Home screen", description: "Calendar and weather widgets, app icons with badges, and a dock, drawn in the iOS style." },
      { title: "WhatsApp-style chat", description: "A chat list and a conversation where messages arrive one by one, with typing, read ticks, timestamps, and a keyboard." },
      { title: "Story in one place", description: "The date, weather, contacts, earlier chat history, and the story script are one editable block, so a new story needs no other code changes." },
    ],
    contributions: [
      "Designed and built the iPhone interface, from the lock screen to the chat, in Next.js with plain JavaScript and CSS.",
      "Wrote the logic for the passcode, notifications, and the timed message playback.",
      "Separated the story data from the interface so stories can be swapped easily.",
    ],
    screenshotCaptions: ["Lock screen and home screen", "Chat list and conversation"],
    screenshotCount: 2,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : projects[projects.length - 1],
    next: i < projects.length - 1 ? projects[i + 1] : projects[0],
  };
}