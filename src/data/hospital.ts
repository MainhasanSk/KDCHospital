export const HOSPITAL_INFO = {
  name: "KDC Hospital",
  tagline: "Your Health, Our Priority.",
  shortDescription:
    "A modern multispeciality hospital in Kalgachia, Barpeta, Assam, committed to accessible, reliable, and patient-focused healthcare.",
  address: {
    street: "Kalgachia",
    district: "Barpeta",
    state: "Assam",
    postalCode: "781319",
    country: "India",
    full: "KDC Hospital, Kalgachia, Barpeta, Assam – 781319, India",
  },
  phones: [
    { display: "+91 6000067151", href: "tel:+916000067151", raw: "916000067151" },
    { display: "+91 9101338805", href: "tel:+919101338805", raw: "919101338805" },
    { display: "03666-291370", href: "tel:03666291370", raw: "03666291370" },
  ],
  whatsappNumber: "916000067151",
  email: "kdclaboratory2018@gmail.com",
  siteUrl: "https://kdchospital.in",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=KDC+Hospital+Kalgachia+Barpeta+Assam+781319",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Kalgachia,Barpeta,Assam,781319&output=embed",
  infrastructure: [
    { label: "Hospital Capacity", value: "30-Bedded", note: "Verify current bed availability at reception" },
    { label: "Private Cabins", value: "5 Cabins", note: "Comfortable inpatient accommodation" },
    { label: "Inpatient Care", value: "IPD", note: "Dedicated inpatient department" },
    { label: "Newborn Care", value: "NICU", note: "Neonatal Intensive Care Unit" },
    { label: "Surgical Suite", value: "Operation Theatre", note: "Equipped for surgical procedures" },
  ],
} as const;

export interface Department {
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  iconName: string;
  services: string[];
  seoTitle: string;
  seoDescription: string;
}

export const DEPARTMENTS: Department[] = [
  {
    slug: "general-medicine",
    name: "General Medicine",
    shortDescription:
      "Comprehensive diagnosis, consultation, and medical management for acute and chronic adult health conditions.",
    overview:
      "Our General Medicine department provides thorough clinical evaluation, preventive care, and ongoing management for fever, infections, respiratory illnesses, hypertension, and other everyday medical concerns for patients in Kalgachia and Barpeta.",
    iconName: "Stethoscope",
    services: [
      "Outpatient specialist consultations",
      "Acute illness and fever evaluation",
      "Hypertension and chronic disease management",
      "Preventive health check-ups and referrals",
    ],
    seoTitle: "General Medicine Department | KDC Hospital, Kalgachia",
    seoDescription:
      "Consult experienced General Medicine specialists at KDC Hospital in Kalgachia, Barpeta, Assam for acute and chronic medical care.",
  },
  {
    slug: "gynaecology-obstetrics",
    name: "Gynaecology & Obstetrics",
    shortDescription:
      "Dedicated women's health, antenatal care, normal and caesarean delivery, and sonography services.",
    overview:
      "Our Gynaecology & Obstetrics department supports women through every stage of life, offering antenatal check-ups, pregnancy monitoring, normal and caesarean delivery facilities, and gynaecological consultations.",
    iconName: "HeartHandshake",
    services: [
      "Antenatal and postnatal care",
      "Normal and caesarean delivery facilities",
      "PCOD / PCOS, menstrual & infertility consultations",
      "Obstetric and pelvic ultrasonography",
    ],
    seoTitle: "Gynaecology & Obstetrics | KDC Hospital, Kalgachia",
    seoDescription:
      "Comprehensive maternity, antenatal care, delivery, and gynaecology consultations at KDC Hospital, Kalgachia, Barpeta.",
  },
  {
    slug: "general-surgery",
    name: "General Surgery",
    shortDescription:
      "Safe, structured surgical consultations and operative care supported by a dedicated Operation Theatre.",
    overview:
      "The General Surgery department at KDC Hospital provides surgical evaluation, pre-operative assessment, and operative procedures in a clean, well-equipped Operation Theatre with inpatient recovery support.",
    iconName: "Scissors",
    services: [
      "Surgical consultations and evaluation",
      "Appendix, Hernia, Gallbladder & Kidney Stone surgeries",
      "Piles, Fistula, Fissure, Prostate & Tonsil procedures",
      "Post-operative inpatient monitoring (IPD)",
    ],
    seoTitle: "General Surgery | KDC Hospital, Kalgachia, Barpeta",
    seoDescription:
      "General Surgery consultations and operative care at KDC Hospital in Kalgachia, Barpeta, Assam.",
  },
  {
    slug: "laparoscopic-surgery",
    name: "Laparoscopic Surgery",
    shortDescription:
      "Minimally invasive surgical consultations and procedures designed for careful recovery.",
    overview:
      "Our surgical team offers laparoscopic surgical consultations and minimally invasive procedures supported by modern Operation Theatre equipment and attentive post-operative care.",
    iconName: "Activity",
    services: [
      "Laparoscopic surgical evaluation",
      "Minimally invasive surgical procedures",
      "Pre-operative diagnostic workup",
      "Inpatient recovery and follow-up",
    ],
    seoTitle: "Laparoscopic Surgery | KDC Hospital, Kalgachia",
    seoDescription:
      "Minimally invasive laparoscopic surgery consultations and care at KDC Hospital, Kalgachia, Barpeta.",
  },
  {
    slug: "orthopaedics",
    name: "Orthopaedics",
    shortDescription:
      "Evaluation and care for bone, joint, fracture, and musculoskeletal conditions.",
    overview:
      "Our Orthopaedics services focus on diagnosing and managing joint pain, fractures, sprains, and musculoskeletal injuries, supported by on-site Digital X-Ray imaging.",
    iconName: "Bone",
    services: [
      "Fracture and injury evaluation",
      "Joint and back pain consultations",
      "Digital X-Ray imaging support",
      "Rehabilitation guidance and follow-up",
    ],
    seoTitle: "Orthopaedics | KDC Hospital, Kalgachia, Barpeta",
    seoDescription:
      "Orthopaedic consultations and Digital X-Ray supported bone and joint care at KDC Hospital, Kalgachia.",
  },
  {
    slug: "paediatrics",
    name: "Paediatrics",
    shortDescription:
      "Compassionate healthcare for infants, children, and adolescents, including newborn support.",
    overview:
      "Our Paediatrics department provides attentive medical care for newborns, infants, and growing children, working closely with our NICU and maternity team.",
    iconName: "Baby",
    services: [
      "Newborn and infant health check-ups",
      "Childhood illness consultations",
      "Growth and nutrition guidance",
      "NICU support for newborns",
    ],
    seoTitle: "Paediatrics | KDC Hospital, Kalgachia, Barpeta",
    seoDescription:
      "Child and newborn healthcare at KDC Hospital, Kalgachia, Barpeta with dedicated Paediatrics and NICU support.",
  },
  {
    slug: "diabetes-care",
    name: "Diabetes Care",
    shortDescription:
      "Structured blood sugar monitoring, dietary guidance, and specialist medical management.",
    overview:
      "Led by our Medicine & Diabetes Specialist, our Diabetes Care services help patients monitor blood glucose, prevent complications, and manage diabetes through regular follow-up and automated lab testing.",
    iconName: "Droplets",
    services: [
      "Specialist diabetes consultations",
      "Automated laboratory blood glucose & HbA1c testing",
      "Blood pressure and metabolic monitoring",
      "Lifestyle and medication guidance",
    ],
    seoTitle: "Diabetes Care | KDC Hospital, Kalgachia, Barpeta",
    seoDescription:
      "Diabetes specialist consultations and automated laboratory testing at KDC Hospital, Kalgachia, Barpeta.",
  },
  {
    slug: "maternal-child-healthcare",
    name: "Maternal & Child Healthcare",
    shortDescription:
      "Integrated care for expectant mothers and newborns with delivery and NICU facilities.",
    overview:
      "Our Maternal & Child Healthcare unit brings together Gynaecology & Obstetrics, Paediatrics, and our Neonatal Intensive Care Unit (NICU) to support mothers and newborns under one roof.",
    iconName: "HeartPulse",
    services: [
      "Antenatal check-ups and ultrasonography",
      "Normal and caesarean delivery facilities",
      "Neonatal Intensive Care Unit (NICU)",
      "Postnatal mother and baby care",
    ],
    seoTitle: "Maternal & Child Healthcare | KDC Hospital, Kalgachia",
    seoDescription:
      "Maternity, delivery, and NICU newborn care at KDC Hospital in Kalgachia, Barpeta, Assam.",
  },
];

export interface Doctor {
  slug: string;
  name: string;
  qualifications: string;
  speciality: string;
  departmentSlug: string;
  scheduleNote: string;
  bio: string;
  image?: string;
  seoTitle: string;
  seoDescription: string;
}

export const DOCTORS: Doctor[] = [
  {
    slug: "dr-zakir-hussain",
    name: "Dr. Zakir Hussain",
    qualifications: "MBBS, MD (Obstetrics & Gynaecology)",
    speciality: "Senior Gynaecologist & Sonologist",
    departmentSlug: "gynaecology-obstetrics",
    scheduleNote: "Please contact hospital reception to confirm consultation timings.",
    bio: "Dr. Zakir Hussain serves as Senior Gynaecologist & Sonologist at KDC Hospital, Kalgachia, providing antenatal care, gynaecological consultations, delivery care, and ultrasonography services.",
    image: "/images/doctors/dr-zakir-hussain.jpg",
    seoTitle: "Dr. Zakir Hussain – Senior Gynaecologist & Sonologist | KDC Hospital",
    seoDescription:
      "Consult Dr. Zakir Hussain (MBBS, MD - Obstetrics & Gynaecology), Senior Gynaecologist & Sonologist at KDC Hospital, Kalgachia, Barpeta.",
  },
  {
    slug: "dr-eunus-selim",
    name: "Dr. Eunus Selim",
    qualifications: "MBBS, MD (Medicine)",
    speciality: "Medicine & Diabetes Specialist",
    departmentSlug: "general-medicine",
    scheduleNote:
      "2 PM onwards daily (as shown in supplied hospital material; please confirm current schedule before visiting).",
    bio: "Dr. Eunus Selim is a Medicine & Diabetes Specialist at KDC Hospital, Kalgachia, offering consultations for general medical conditions, diabetes management, and chronic care.",
    image: "/images/doctors/dr-eunus-selim.jpg",
    seoTitle: "Dr. Eunus Selim – Medicine & Diabetes Specialist | KDC Hospital",
    seoDescription:
      "Consult Dr. Eunus Selim (MBBS, MD - Medicine), Medicine & Diabetes Specialist at KDC Hospital, Kalgachia, Barpeta.",
  },
  {
    slug: "dr-anowar-hussain",
    name: "Dr. Anowar Hussain",
    qualifications: "MBBS, MS (Surgery)",
    speciality: "General & Laparoscopic Surgery",
    departmentSlug: "general-surgery",
    scheduleNote: "Please contact hospital reception to confirm consultation timings.",
    bio: "Dr. Anowar Hussain is a General & Laparoscopic Surgeon at KDC Hospital, Kalgachia, providing surgical consultations and operative care.",
    image: "/images/doctors/dr-anowar-hussain.jpg",
    seoTitle: "Dr. Anowar Hussain – General & Laparoscopic Surgeon | KDC Hospital",
    seoDescription:
      "Consult Dr. Anowar Hussain (MBBS, MS - Surgery) for General & Laparoscopic Surgery at KDC Hospital, Kalgachia, Barpeta.",
  },
  {
    slug: "dr-muslima-firdous-khan",
    name: "Dr. Muslima Firdous Khan",
    qualifications: "MBBS, MS (Obs & Gynae) AMCH",
    speciality: "Senior Gynaecologist & Sonologist",
    departmentSlug: "gynaecology-obstetrics",
    scheduleNote: "10 AM to 5 PM (as shown in supplied hospital material; please confirm current schedule before visiting).",
    bio: "Dr. Muslima Firdous Khan is a Senior Gynaecologist & Sonologist at KDC Hospital, Kalgachia, providing antenatal check-ups, normal and caesarean delivery care, PCOD/PCOS management, infertility consultation, and women's health services.",
    image: "/images/doctors/dr-muslima-firdous-khan.jpg",
    seoTitle: "Dr. Muslima Firdous Khan – Senior Gynaecologist & Sonologist | KDC Hospital",
    seoDescription:
      "Consult Dr. Muslima Firdous Khan (MBBS, MS - Obs & Gynae, AMCH), Senior Gynaecologist & Sonologist at KDC Hospital, Kalgachia, Barpeta.",
  },
];

export interface Facility {
  name: string;
  shortDescription: string;
  category: "Diagnostic" | "Clinical" | "Inpatient";
  iconName: string;
}

export const FACILITIES: Facility[] = [
  {
    name: "Ultrasonography",
    shortDescription:
      "Diagnostic ultrasound imaging for obstetric, abdominal, and pelvic evaluations.",
    category: "Diagnostic",
    iconName: "Scan",
  },
  {
    name: "Digital X-Ray",
    shortDescription:
      "Clear, rapid digital radiography for bone, chest, and orthopaedic assessments.",
    category: "Diagnostic",
    iconName: "FileScan",
  },
  {
    name: "Fully Automated Laboratory",
    shortDescription:
      "Reliable blood, urine, and biochemical testing with automated precision.",
    category: "Diagnostic",
    iconName: "FlaskConical",
  },
  {
    name: "Automated ECG",
    shortDescription:
      "Quick and accurate electrocardiogram testing for cardiac rhythm evaluation.",
    category: "Diagnostic",
    iconName: "Activity",
  },
  {
    name: "Operation Theatre",
    shortDescription:
      "Well-equipped surgical suite supporting general and laparoscopic procedures.",
    category: "Clinical",
    iconName: "ShieldCheck",
  },
  {
    name: "IPD – Inpatient Department",
    shortDescription:
      "Clean inpatient wards and 5 private cabins for comfortable recovery.",
    category: "Inpatient",
    iconName: "BedDouble",
  },
  {
    name: "NICU – Neonatal Intensive Care Unit",
    shortDescription:
      "Dedicated neonatal care unit for newborns requiring close monitoring.",
    category: "Inpatient",
    iconName: "Baby",
  },
  {
    name: "Maternity & Delivery Facilities",
    shortDescription:
      "Supportive facilities for normal and caesarean deliveries.",
    category: "Clinical",
    iconName: "HeartHandshake",
  },
  {
    name: "Specialist Doctor Consultations",
    shortDescription:
      "Outpatient consultations across Medicine, Surgery, Gynaecology, and more.",
    category: "Clinical",
    iconName: "Stethoscope",
  },
  {
    name: "Medicine Services",
    shortDescription:
      "On-site pharmacy and medicine support for convenient patient care.",
    category: "Clinical",
    iconName: "Pill",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Hospital Infrastructure"
    | "Operation Theatre"
    | "Patient Care"
    | "Medical Facilities";
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "building",
    title: "KDC Hospital Exterior, Kalgachia",
    category: "Hospital Infrastructure",
    image: "/images/hospital/building.jpg",
    alt: "Front exterior view of KDC Hospital in Kalgachia, Barpeta, Assam",
  },
  {
    id: "reception",
    title: "Hospital Reception & Helpdesk",
    category: "Patient Care",
    image: "/images/hospital/reception.jpg",
    alt: "KDC Hospital reception desk with staff ready to assist patients",
  },
  {
    id: "corridor",
    title: "Clean Hospital Corridor & Pharmacy",
    category: "Hospital Infrastructure",
    image: "/images/hospital/corridor.jpg",
    alt: "Clean interior corridor and pharmacy counter at KDC Hospital",
  },
  {
    id: "operation-theatre",
    title: "Modern Operation Theatre",
    category: "Operation Theatre",
    image: "/images/hospital/operation-theatre.jpg",
    alt: "Equipped Operation Theatre at KDC Hospital, Kalgachia",
  },
];
