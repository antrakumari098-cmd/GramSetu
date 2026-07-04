// Realistic mock data representing panchayat projects, schemes, complaints, and roles
// under the Ministry of Panchayati Raj, Government of India.

export const INITIAL_PROJECTS = [
  {
    id: "PRJ-2026-001",
    projectName: "Jal Jeevan Mission: Overhead Water Tank & Pipe Connection",
    department: "Drinking Water and Sanitation",
    village: "Rampur",
    district: "Patna",
    state: "Bihar",
    budget: 1850000,
    fundReleased: 1450000,
    fundUsed: 1200000,
    completionPercentage: 80,
    status: "In Progress",
    officer: "Rajesh Kumar (Panchayat Secretary)",
    approvalDate: "2026-01-15",
    expectedCompletion: "2026-08-30",
    latitude: "25.6026",
    longitude: "85.1376",
    geoTaggedImages: [
      {
        url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80",
        timestamp: "2026-02-28 11:30 AM",
        description: "Foundation stone and drilling work",
        latitude: "25.6025",
        longitude: "85.1375",
        status: "Verified"
      },
      {
        url: "https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&w=600&q=80",
        timestamp: "2026-05-10 03:15 PM",
        description: "Overhead tank structure construction complete",
        latitude: "25.6026",
        longitude: "85.1377",
        status: "Verified"
      }
    ],
    blockchainHash: "0x8f2a4c680bdbe9541a54a72d73ff6695bdf3d5a15320c1598f4cd5c5a019d08e",
    IPFSHash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
    timeline: [
      {
        date: "2026-01-15",
        title: "Project Approved",
        description: "Administrative approval and fund sanction of ₹18,50,000 under Jal Jeevan Mission.",
        status: "Approved",
        blockNumber: 104230,
        txHash: "0x123f4c68...d08e"
      },
      {
        date: "2026-02-01",
        title: "First Installment Released",
        description: "₹5,00,000 released for site preparation and procurement.",
        status: "Approved",
        blockNumber: 104512,
        txHash: "0x456a4c68...a231"
      },
      {
        date: "2026-02-28",
        title: "Foundation Complete & Geo-Tagged",
        description: "Site layout completed. Foundation photo uploaded with GPS metadata coordinates.",
        status: "In Progress",
        blockNumber: 105284,
        txHash: "0x789b4c68...f89c",
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80"
      },
      {
        date: "2026-04-10",
        title: "Second Installment Released",
        description: "₹9,50,000 released following satisfactory progress evaluation.",
        status: "Approved",
        blockNumber: 106190,
        txHash: "0xabc94c68...e71b"
      },
      {
        date: "2026-05-10",
        title: "Structure Elevation Geo-Tagged",
        description: "Main concrete column and container work finished and verified.",
        status: "In Progress",
        blockNumber: 107052,
        txHash: "0xdef24c68...d89e",
        image: "https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&w=600&q=80"
      }
    ],
    documents: [
      { name: "JJM_Sanction_Letter.pdf", size: "1.2 MB", type: "PDF", ipfs: "QmYwAPJthQPmMHjDxw49dxsi12KsJuETwnvNDXYcZstup1" },
      { name: "Technical_Feasibility_Report.pdf", size: "4.8 MB", type: "PDF", ipfs: "QmT5Nv3oqd91_feSBvD2ySzgEquW6CLALw7s21C11y2Bss" }
    ],
    citizenComplaints: []
  },
  {
    id: "PRJ-2026-002",
    projectName: "PM Gram Sadak Yojana: Rampur Link Road Construction",
    department: "Rural Development",
    village: "Rampur",
    district: "Patna",
    state: "Bihar",
    budget: 3420000,
    fundReleased: 3420000,
    fundUsed: 3420000,
    completionPercentage: 100,
    status: "Audited",
    officer: "Rajesh Kumar (Panchayat Secretary)",
    approvalDate: "2025-06-10",
    expectedCompletion: "2026-03-15",
    latitude: "25.6088",
    longitude: "85.1412",
    geoTaggedImages: [
      {
        url: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80",
        timestamp: "2025-08-20 09:00 AM",
        description: "Sub-grade preparation and leveling",
        latitude: "25.6085",
        longitude: "85.1410",
        status: "Verified"
      },
      {
        url: "https://images.unsplash.com/photo-1599740831102-127e99ffc71b?auto=format&fit=crop&w=600&q=80",
        timestamp: "2026-03-10 04:30 PM",
        description: "Bituminous blacktop layering completed",
        latitude: "25.6087",
        longitude: "85.1413",
        status: "Verified"
      }
    ],
    blockchainHash: "0x2e8b28f3a9e71b28de8374fbcc8a04cd82b3d847192a83bd783ecf298cde3281",
    IPFSHash: "QmPvW1sToxgYqX6vHq15JbSzGgWbXgA6JsdTqX93W1e3Yt",
    timeline: [
      {
        date: "2025-06-10",
        title: "Project Approved",
        description: "Administrative approval for 3.2km road linking Rampur to Highway.",
        status: "Approved",
        blockNumber: 91040,
        txHash: "0x91040a4b...3281"
      },
      {
        date: "2025-07-01",
        title: "Total Budget Released",
        description: "Full funding of ₹34,20,000 allocated for execution.",
        status: "Approved",
        blockNumber: 92380,
        txHash: "0x92380b2a...a928"
      },
      {
        date: "2025-08-20",
        title: "Road Sub-Grade Verified",
        description: "Levelling and gravel layering geo-tag approved.",
        status: "In Progress",
        blockNumber: 94002,
        txHash: "0x94002c3d...bb11",
        image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80"
      },
      {
        date: "2026-03-10",
        title: "Blacktopping Complete",
        description: "All construction milestones achieved. Site fully paved.",
        status: "Completed",
        blockNumber: 99401,
        txHash: "0x99401d4e...ee42",
        image: "https://images.unsplash.com/photo-1599740831102-127e99ffc71b?auto=format&fit=crop&w=600&q=80"
      },
      {
        date: "2026-04-18",
        title: "Third-Party Government Audit",
        description: "Social audit and mechanical checks conducted. Certified with zero discrepancies.",
        status: "Audited",
        blockNumber: 101030,
        txHash: "0x101030e8...cd22"
      }
    ],
    documents: [
      { name: "PMGSY_Detailed_Project_Report.pdf", size: "8.5 MB", type: "PDF", ipfs: "QmS7WpP9fV2dD741y48sF12D75sS71c12d48f72qX98y2e" },
      { name: "Audit_Completion_Certificate.pdf", size: "1.1 MB", type: "PDF", ipfs: "QmR8VwS7c93yA158D71sE19F55sW72a22b90d89wQ48q22" }
    ],
    citizenComplaints: []
  },
  {
    id: "PRJ-2026-003",
    projectName: "Samagra Shiksha: Primary School Building Extension",
    department: "School Education and Literacy",
    village: "Shampur",
    district: "Patna",
    state: "Bihar",
    budget: 1200000,
    fundReleased: 600000,
    fundUsed: 580000,
    completionPercentage: 45,
    status: "In Progress",
    officer: "Sunita Devi (Panchayat Head / Sarpanch)",
    approvalDate: "2026-02-10",
    expectedCompletion: "2026-09-15",
    latitude: "25.6125",
    longitude: "85.1221",
    geoTaggedImages: [
      {
        url: "https://images.unsplash.com/photo-1590402421685-65cdd28a49c9?auto=format&fit=crop&w=600&q=80",
        timestamp: "2026-03-25 10:45 AM",
        description: "Brick laying up to lintel level",
        latitude: "25.6124",
        longitude: "85.1220",
        status: "Verified"
      }
    ],
    blockchainHash: "0x6a12b4e8e25bd1104ef96280b2a8d11c79c88be2ef902b1f845d064c5826f42b",
    IPFSHash: "QmUD8sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ11sR",
    timeline: [
      {
        date: "2026-02-10",
        title: "Project Approved",
        description: "Construction of 2 additional smart classrooms for Shampur Primary School sanctioned.",
        status: "Approved",
        blockNumber: 104890,
        txHash: "0x104890f8...f42b"
      },
      {
        date: "2026-02-20",
        title: "First Installment Released",
        description: "₹6,00,000 released for material purchasing and workforce hire.",
        status: "Approved",
        blockNumber: 105020,
        txHash: "0x105020a1...2b2b"
      },
      {
        date: "2026-03-25",
        title: "Lintel Construction Geo-Tagged",
        description: "Main wall frames constructed and geo-tagged.",
        status: "In Progress",
        blockNumber: 105820,
        txHash: "0x105820c3...d22e",
        image: "https://images.unsplash.com/photo-1590402421685-65cdd28a49c9?auto=format&fit=crop&w=600&q=80"
      }
    ],
    documents: [
      { name: "School_Extension_Plan.pdf", size: "3.2 MB", type: "PDF", ipfs: "QmZ3yX7wS12a159D71sE19F55sW72a22b90d89wQ48q22" }
    ],
    citizenComplaints: ["COM-2026-002"]
  },
  {
    id: "PRJ-2026-004",
    projectName: "Swachh Bharat Mission: Community Sanitary Complex",
    department: "Drinking Water and Sanitation",
    village: "Bhimpur",
    district: "Patna",
    state: "Bihar",
    budget: 850000,
    fundReleased: 850000,
    fundUsed: 820000,
    completionPercentage: 100,
    status: "Approved",
    officer: "Amit Singh (Gram Panchayat Assistant)",
    approvalDate: "2025-08-01",
    expectedCompletion: "2026-01-10",
    latitude: "25.5901",
    longitude: "85.1105",
    geoTaggedImages: [
      {
        url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
        timestamp: "2025-10-15 02:00 PM",
        description: "Completed Community Toilet block",
        latitude: "25.5900",
        longitude: "85.1104",
        status: "Verified"
      }
    ],
    blockchainHash: "0xf3e82b781a91e505bf74decf66bc8d15ba40ce2ef902b1f845d064c5826f55cc",
    IPFSHash: "QmTR9sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ33sE",
    timeline: [
      {
        date: "2025-08-01",
        title: "Project Approved",
        description: "Sanitary complex construction sanctioned under Swachh Bharat Gramin scheme.",
        status: "Approved",
        blockNumber: 93400,
        txHash: "0x93400b1a...55cc"
      },
      {
        date: "2025-09-01",
        title: "Funds Released",
        description: "Full amount of ₹8,50,000 released directly to Panchayat treasury.",
        status: "Approved",
        blockNumber: 94100,
        txHash: "0x94100c3c...dd21"
      },
      {
        date: "2025-10-15",
        title: "Work Completed & Geo-Tagged",
        description: "Building, fittings, and solar pump installation completed. Final verified photo uploaded.",
        status: "Completed",
        blockNumber: 95300,
        txHash: "0x95300d4d...ee45",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80"
      }
    ],
    documents: [
      { name: "SBM_Sanitary_Approval_DPR.pdf", size: "2.1 MB", type: "PDF", ipfs: "QmV9sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ44sW" }
    ],
    citizenComplaints: []
  },
  {
    id: "PRJ-2026-005",
    projectName: "National Health Mission: Ayushman Arogya Mandir Upgrade",
    department: "Health and Family Welfare",
    village: "Kishanpur",
    district: "Patna",
    state: "Bihar",
    budget: 2100000,
    fundReleased: 1100000,
    fundUsed: 1250000, // Suspicious! Fund used is higher than released!
    completionPercentage: 50,
    status: "In Progress",
    officer: "Vikas Sinha (Block Development Officer)",
    approvalDate: "2026-02-01",
    expectedCompletion: "2026-10-15",
    latitude: "25.6310",
    longitude: "85.1601",
    geoTaggedImages: [
      {
        url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
        timestamp: "2026-04-05 11:00 AM",
        description: "Renovation and plastering of main clinic rooms",
        latitude: "25.6312",
        longitude: "85.1603",
        status: "Verified"
      }
    ],
    blockchainHash: "0x4e8b28f3a9e71b28de8374fbcc8a04cd82b3d847192a83bd783ecf298cde441a",
    IPFSHash: "QmXD3sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ55sQ",
    timeline: [
      {
        date: "2026-02-01",
        title: "Project Approved",
        description: "Upgrading rural health sub-centre to Ayushman Arogya Mandir Wellness Centre.",
        status: "Approved",
        blockNumber: 104600,
        txHash: "0x104600b8...441a"
      },
      {
        date: "2026-03-01",
        title: "First Installment Released",
        description: "₹11,00,000 disbursed for structural repairs and clinical equipment procurement.",
        status: "Approved",
        blockNumber: 105001,
        txHash: "0x105001d2...ea90"
      },
      {
        date: "2026-04-05",
        title: "Internal Plastering Geo-Tagged",
        description: "Wards and medicine storage rooms renovated and photographed.",
        status: "In Progress",
        blockNumber: 105990,
        txHash: "0x105990c4...77ab",
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80"
      }
    ],
    documents: [
      { name: "NHM_PHC_Upgrade_Sanction.pdf", size: "4.1 MB", type: "PDF", ipfs: "QmP4sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ66sA" }
    ],
    citizenComplaints: ["COM-2026-001"]
  },
  {
    id: "PRJ-2026-006",
    projectName: "Rashtriya Gram Swaraj Abhiyan: Panchayat Bhawan Solar Electrification",
    department: "Panchayati Raj",
    village: "Gopalpur",
    district: "Patna",
    state: "Bihar",
    budget: 950000,
    fundReleased: 950000,
    fundUsed: 940000,
    completionPercentage: 100,
    status: "Audited",
    officer: "Rameshwar Prasad (Gram Pradhan)",
    approvalDate: "2025-05-20",
    expectedCompletion: "2025-11-30",
    latitude: "25.5780",
    longitude: "85.0920",
    geoTaggedImages: [
      {
        url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
        timestamp: "2025-09-12 11:30 AM",
        description: "Rooftop solar panel grid installation complete",
        latitude: "25.5781",
        longitude: "85.0921",
        status: "Verified"
      }
    ],
    blockchainHash: "0xa2e82b781a91e505bf74decf66bc8d15ba40ce2ef902b1f845d064c5826f66dd",
    IPFSHash: "QmZA9sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ77sF",
    timeline: [
      {
        date: "2025-05-20",
        title: "Project Sanctioned",
        description: "Approved installation of 5kW rooftop solar panels and battery backup.",
        status: "Approved",
        blockNumber: 88500,
        txHash: "0x88500b1a...66dd"
      },
      {
        date: "2025-09-12",
        title: "Solar Grid Commissioned",
        description: "Panels fitted and connected. Full system operational and feeding energy.",
        status: "Completed",
        blockNumber: 90210,
        txHash: "0x90210c4c...ee31",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80"
      },
      {
        date: "2025-12-05",
        title: "Official District Audit",
        description: "Verification of generation logs, cost tracking, and physical grid. Signed off.",
        status: "Audited",
        blockNumber: 93100,
        txHash: "0x93100d5d...bb77"
      }
    ],
    documents: [
      { name: "RGSA_Solar_Sanction.pdf", size: "1.8 MB", type: "PDF", ipfs: "QmB4sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ88sX" },
      { name: "Solar_Audit_Report.pdf", size: "2.3 MB", type: "PDF", ipfs: "QmC4sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ99sZ" }
    ],
    citizenComplaints: []
  },
  {
    id: "PRJ-2026-007",
    projectName: "Mahatma Gandhi NREGA: Desiltation of Rampur Community Pond",
    department: "Rural Development",
    village: "Rampur",
    district: "Patna",
    state: "Bihar",
    budget: 650000,
    fundReleased: 350000,
    fundUsed: 350000,
    completionPercentage: 100,
    status: "Approved", // Approved status, awaiting audit
    officer: "Rajesh Kumar (Panchayat Secretary)",
    approvalDate: "2026-03-01",
    expectedCompletion: "2026-06-01",
    latitude: "25.6040",
    longitude: "85.1430",
    geoTaggedImages: [
      {
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
        timestamp: "2026-05-20 08:30 AM",
        description: "Community tank desilted and bunding complete",
        latitude: "25.6039",
        longitude: "85.1429",
        status: "Verified"
      }
    ],
    blockchainHash: "0xd2a82b781a91e505bf74decf66bc8d15ba40ce2ef902b1f845d064c5826f77ff",
    IPFSHash: "QmFD9sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ00sD",
    timeline: [
      {
        date: "2026-03-01",
        title: "Work Order Issued",
        description: "Desiltation and water containment structure repair approved to provide 4,500 person-days of labor.",
        status: "Approved",
        blockNumber: 105100,
        txHash: "0x105100a1...77ff"
      },
      {
        date: "2026-05-20",
        title: "Pond Excavation Complete",
        description: "Desiltation completed, banks strengthened, geo-tagged photo uploaded.",
        status: "Completed",
        blockNumber: 107500,
        txHash: "0x107500c4...ee12",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80"
      }
    ],
    documents: [
      { name: "MGNREGA_Work_Order.pdf", size: "3.5 MB", type: "PDF", ipfs: "QmD4sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ11sK" }
    ],
    citizenComplaints: []
  },
  {
    id: "PRJ-2026-008",
    projectName: "National Health Mission: Bhimpur Sub-Centre Building Repair",
    department: "Health and Family Welfare",
    village: "Bhimpur",
    district: "Patna",
    state: "Bihar",
    budget: 1500000,
    fundReleased: 100000,
    fundUsed: 90000,
    completionPercentage: 5,
    status: "Approved",
    officer: "Amit Singh (Gram Panchayat Assistant)",
    approvalDate: "2026-06-15",
    expectedCompletion: "2027-02-28",
    latitude: "25.5925",
    longitude: "85.1120",
    geoTaggedImages: [],
    blockchainHash: "0xb7c82b781a91e505bf74decf66bc8d15ba40ce2ef902b1f845d064c5826f88aa",
    IPFSHash: "QmGE9sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ22sL",
    timeline: [
      {
        date: "2026-06-15",
        title: "Administrative Approval Received",
        description: "Repair and reconstruction of Bhimpur sub-centre structural damage authorized.",
        status: "Approved",
        blockNumber: 108300,
        txHash: "0x108300a2...88aa"
      },
      {
        date: "2026-06-25",
        title: "Initial Advance Released",
        description: "₹1,00,000 released for architectural analysis and safety netting installation.",
        status: "Approved",
        blockNumber: 108510,
        txHash: "0x108510c3...ff11"
      }
    ],
    documents: [
      { name: "PHC_Repair_Safety_Report.pdf", size: "1.9 MB", type: "PDF", ipfs: "QmE4sPqX9eYJzB2Hqd93WdSeWc12u7tX92WkD11gJ33sP" }
    ],
    citizenComplaints: []
  }
];

export const INITIAL_COMPLAINTS = [
  {
    id: "COM-2026-001",
    trackingNumber: "GS-CMP-981242",
    projectId: "PRJ-2026-005",
    projectName: "National Health Mission: Ayushman Arogya Mandir Upgrade",
    category: "Financial Discrepancy",
    village: "Kishanpur",
    district: "Patna",
    state: "Bihar",
    description: "The dashboard reports that ₹12.5 Lakhs has been used, but only 1 room plastering has been completed. The released funds are only ₹11 Lakhs. There is a clear mismatch and potential fund siphoning. Please audit immediately.",
    status: "Pending Investigation",
    citizenName: "Ramesh Mishra",
    citizenPhone: "+91 98765 43210",
    dateFiled: "2026-04-10",
    image: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80",
    timeline: [
      {
        date: "2026-04-10",
        status: "Submitted",
        description: "Complaint filed online by citizen Ramesh Mishra with tracking number GS-CMP-981242."
      }
    ]
  },
  {
    id: "COM-2026-002",
    trackingNumber: "GS-CMP-724185",
    projectId: "PRJ-2026-003",
    projectName: "Samagra Shiksha: Primary School Building Extension",
    category: "Poor Quality Work",
    village: "Shampur",
    district: "Patna",
    state: "Bihar",
    description: "The concrete bricks being used in the construction are crumbly and of low grade. They do not meet standard construction guidelines. Children's safety will be at risk.",
    status: "Action Scheduled",
    citizenName: "Sudha Devi",
    citizenPhone: "+91 94312 87654",
    dateFiled: "2026-04-01",
    image: "https://images.unsplash.com/photo-1590402421685-65cdd28a49c9?auto=format&fit=crop&w=600&q=80",
    timeline: [
      {
        date: "2026-04-01",
        status: "Submitted",
        description: "Complaint filed online by citizen Sudha Devi."
      },
      {
        date: "2026-04-15",
        status: "Reviewed",
        description: "Reviewed by Block Development Officer. Deemed valid complaint."
      },
      {
        date: "2026-04-20",
        status: "Action Scheduled",
        description: "District Inspector scheduled to visit Shampur site on July 10, 2026 to collect material samples."
      }
    ]
  }
];

export const DEPARTMENTS = [
  "Drinking Water and Sanitation",
  "Rural Development",
  "School Education and Literacy",
  "Health and Family Welfare",
  "Panchayati Raj"
];

export const VILLAGES = [
  "Rampur",
  "Shampur",
  "Bhimpur",
  "Gopalpur",
  "Kishanpur"
];
