import {
  Building2,
  Scale,
  Wallet,
  UserCheck,
  ClipboardCheck,
  LucideIcon
} from "lucide-react";

export interface ServiceFeature {
  text: string;
}

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: ServiceFeature[];
}

export const services: Service[] = [
  {
    id: "establishment-licensing",
    icon: Building2,
    title: "Establishment & Licensing Compliance",
    shortDescription: "Streamline business setup and licensing requirements",
    fullDescription: "We streamline your business setup and ensure continuous compliance with all registration and licensing requirements. From initial establishment to ongoing renewals, we handle the complexity so you can focus on growth.",
    features: [
      { text: "Shops & Establishments Act" },
      { text: "Trade License" },
      { text: "Professional Tax (for Employers & Employees)" },
      { text: "Provident Fund (PF) & ESI Compliance" },
      { text: "Labour Welfare Fund Registration" },
      { text: "Contract Labour Act Registration" },
      { text: "Factories Act & BOCW Act Compliance" },
      { text: "Interstate Migrant Workmen Registration" },
    ],
  },
  {
    id: "statutory-labour-law",
    icon: Scale,
    title: "Statutory & Labour Law Compliance",
    shortDescription: "Navigate complex labour laws with confidence",
    fullDescription: "Navigate the complex landscape of labour laws with confidence. Our comprehensive statutory compliance management ensures your organization meets all legal obligations while minimizing operational disruptions and compliance risks.",
    features: [
      { text: "Factories Act, 1948" },
      { text: "Contract Labour (Regulation & Abolition) Act, 1970" },
      { text: "Shops & Establishment Acts (State-specific)" },
      { text: "POSH Compliance" },
      { text: "Minimum Wages & Payment of Bonus Acts" },
      { text: "Industrial Relations, Disputes, and Trade Union Acts" },
      { text: "Building & Other Construction Workers Act" },
      { text: "Labour Welfare Fund Act" },
    ],
  },
  {
    id: "payroll-management",
    icon: Wallet,
    title: "Payroll Management",
    shortDescription: "Accurate, confidential payroll processing",
    fullDescription: "Accurate, confidential, and compliant payroll processing for businesses of all sizes. We transform payroll from a time-consuming burden into a seamless, error-free process that your employees can trust.",
    features: [
      { text: "Employee lifecycle management" },
      { text: "Salary calculation & disbursement" },
      { text: "Statutory deductions (PF, ESI, PT, TDS, LWF)" },
      { text: "Reimbursements, arrears, and settlements" },
      { text: "Payroll audits & MIS reports" },
    ],
  },
  {
    id: "employee-verification",
    icon: UserCheck,
    title: "Employee Verification Services",
    shortDescription: "Build a trustworthy workforce",
    fullDescription: "Build a trustworthy workforce with our thorough employee verification services. We conduct detailed background checks to help you hire with confidence, reduce risk, and maintain organizational integrity.",
    features: [
      { text: "Background & Court Record Verification" },
      { text: "Police / Character Verification" },
      { text: "Address Verification" },
      { text: "Identity Verification" },
      { text: "Education & Employment Verification" },
    ],
  },
  {
    id: "risk-compliance-audits",
    icon: ClipboardCheck,
    title: "Risk & Compliance Audits",
    shortDescription: "Proactive compliance audits",
    fullDescription: "Proactive compliance audits that identify and address gaps before they become costly problems. Our systematic audit approach ensures your organization is always inspection-ready and protected from penalties.",
    features: [
      { text: "Internal & third-party audits" },
      { text: "Documentation and register reviews" },
      { text: "Risk identification and correction planning" },
      { text: "Legal inspection readiness support" },
    ],
  },
];
