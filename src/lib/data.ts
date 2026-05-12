import { 
  Server, PhoneCall, Lock, Database, Network, 
  Monitor, HardDrive, Wifi, Printer, Cpu,
  Code2, Globe, Smartphone, BarChart3, ShieldCheck,
  Search, Shield, Zap, CheckCircle2
} from 'lucide-react';

export const hardwareSolutions = [
  {
    id: 'telephony',
    icon: PhoneCall,
    title: 'IP Telephony',
    desc: 'Advanced VoIP and IP-PBX systems from Cisco and Yealink for modern business communication.',
    longDesc: 'Our IP Telephony solutions bring enterprise-grade communication to SMEs. We design and implement scalable VoIP architectures that reduce costs while improving collaboration through HD voice, video conferencing, and unified messaging.',
    image: 'https://images.unsplash.com/photo-1520923642038-b4259ace9439?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Cloud & On-premise IP-PBX',
      'Unified Communications',
      'Video Conferencing Systems',
      'Mobile App Integration',
      'Call Center Solutions'
    ],
    specs: [
      'SIP/H.323 Support',
      'High-Availability Clustering',
      'End-to-end Encryption',
      'CRM Integration API'
    ],
    color: '#00ffa3',
  },
  {
    id: 'access-control',
    icon: Lock,
    title: 'Access Control',
    desc: 'Biometric and RFID-based access management systems to secure your physical premises.',
    longDesc: 'Secure your assets with our state-of-the-art access control systems. From biometric facial recognition to smart card readers, we provide integrated security solutions that give you full control over who enters your facility and when.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Facial Recognition Terminals',
      'Fingerprint & Palm Scanning',
      'RFID & Smart Card Readers',
      'Time & Attendance Tracking',
      'Mobile Access Keys'
    ],
    specs: [
      'Computer Vision AI',
      'Wiegand & OSDP Protocol',
      'Cloud Management Portal',
      'Integration with Fire Alarms'
    ],
    color: '#a855f7',
  },
  {
    id: 'servers',
    icon: Server,
    title: 'Enterprise Servers',
    desc: 'High-performance Dell PowerEdge and HP ProLiant servers tailored for virtualization and AI.',
    longDesc: 'Power your business applications with our enterprise server solutions. We specialize in high-density rack and tower servers designed for virtualization, high-performance computing (HPC), and mission-critical database workloads.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Rack & Tower Servers',
      'Blade Infrastructure',
      'GPU-Optimized for AI',
      'Redundant Power & Cooling',
      'Remote Management (iDRAC/iLO)'
    ],
    specs: [
      'Latest Intel/AMD Processors',
      'Up to 8TB RAM Capacity',
      'NVMe Storage Tiers',
      '100GbE Networking'
    ],
    color: '#f59e0b',
  },
  {
    id: 'networking',
    icon: Wifi,
    title: 'Networking Gear',
    desc: 'Enterprise-grade Cisco switches, Ubiquiti access points, and Fortinet firewalls.',
    longDesc: 'Build a resilient foundation for your digital operations. Our networking solutions cover everything from core switching and SD-WAN to high-density WiFi 6 and next-generation firewalls.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Core & Access Switching',
      'WiFi 6/6E Infrastructure',
      'SD-WAN & Routing',
      'Next-Gen Firewalls',
      'Network Monitoring'
    ],
    specs: [
      'Multi-Gigabit Support',
      'Layer 3 Advanced Routing',
      'Zero-Trust Security',
      'Cloud-Managed Options'
    ],
    color: '#06b6d4',
  }
];

export const softwareSolutions = [
  {
    id: 'erp-crm',
    icon: Database,
    title: 'ERP & CRM Systems',
    desc: 'Expert implementation of Odoo, SAP, and Microsoft Dynamics to streamline operations.',
    longDesc: 'Transform your business processes with our ERP and CRM integration services. We help you unify sales, inventory, finance, and human resources into a single, cohesive platform that provides real-time visibility and control.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Odoo Customization',
      'SAP Business One Setup',
      'Salesforce/Dynamics CRM',
      'Business Process Mapping',
      'Legacy Data Migration'
    ],
    specs: [
      'Mobile-First Interface',
      'RESTful API Integration',
      'Modular Architecture',
      'Multilingual Support'
    ],
    color: '#ec4899',
  },
  {
    id: 'cloud-devops',
    icon: Globe,
    title: 'Cloud & DevOps',
    desc: 'Strategic cloud migration and managed services on AWS, Azure, and Google Cloud.',
    longDesc: 'Scale your infrastructure with confidence. Our cloud and DevOps experts help you navigate the complexities of multi-cloud environments, automated CI/CD pipelines, and container orchestration.',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=1200',
    features: [
      'AWS/Azure Migration',
      'Kubernetes Orchestration',
      'Serverless Architectures',
      'Cloud Security Audits',
      'Cost Optimization'
    ],
    specs: [
      'Infrastructure as Code (IaC)',
      'Blue-Green Deployment',
      'Auto-scaling Groups',
      'Multi-region Availability'
    ],
    color: '#00ffa3',
  }
];

export const products = [
  {
    id: 'dell-r750',
    name: 'Dell PowerEdge R750',
    category: 'Servers',
    icon: Server,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
    description: 'High-performance 2U rack server for demanding enterprise workloads.',
    longDescription: 'The Dell PowerEdge R750, powered by 3rd Generation Intel® Xeon® Scalable processors, is a rack server to address application performance and acceleration. It is a dual-socket 2U rack server that delivers outstanding performance for the most demanding workloads.',
    specs: ['Dual Intel Xeon Scalable', 'Up to 8TB RAM', 'PCIe Gen4 support', '24 NVMe drives'],
    features: ['AI Acceleration', 'Advanced Thermal Design', 'iDRAC9 Management', 'Cyber Resilient Architecture'],
    price: 'Starting from $4,500',
    color: '#00ffa3',
  },
  {
    id: 'cisco-8845',
    name: 'Cisco IP Phone 8845',
    category: 'Telephony',
    icon: PhoneCall,
    image: 'https://images.unsplash.com/photo-1520923642038-b4259ace9439?auto=format&fit=crop&q=80&w=800',
    description: 'Advanced VoIP video phone for crystal-clear business communication.',
    longDescription: 'The Cisco IP Phone 8845 offers superior voice quality and 720p HD video. It is ideal for knowledge workers, administrative and managerial staff. It includes a built-in Gigabit Ethernet switch for your PC connection.',
    specs: ['720p HD Video', 'Bluetooth 4.1', 'Gigabit Ethernet', 'Wideband Audio'],
    features: ['One-touch join', 'Mobile Voice Straddling', 'Programmable Keys', 'PoE Support'],
    price: 'Starting from $350',
    color: '#a855f7',
  },
  {
    id: 'zkteco-g3-pro',
    name: 'ZKTeco G3 Pro',
    category: 'Access Control',
    icon: Lock,
    image: 'https://images.unsplash.com/photo-1557597774-9d2739f85a94?auto=format&fit=crop&q=80&w=800',
    description: 'Multi-biometric identification terminal with facial & fingerprint recognition.',
    longDescription: 'G3 Pro is the industry first multi-biometric terminal powered by Computer Vision technology. It features advanced facial recognition, fingerprint scanning, and RFID card verification for secure and rapid access management.',
    specs: ['3,000 Faces', '5,000 Fingerprints', '10,000 Cards', '100,000 Logs'],
    features: ['Live Face Detection', 'Anti-Spoofing', 'Cloud Management', 'Wiegand Output'],
    price: 'Starting from $580',
    color: '#f59e0b',
  },
  {
    id: 'postgres-managed',
    name: 'PostgreSQL Managed Cluster',
    category: 'Databases',
    icon: Database,
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=800',
    description: 'Fully managed, highly available SQL database solutions.',
    longDescription: 'Our managed PostgreSQL service provides automated backups, high availability, and seamless scaling. We handle the patching, security, and optimization so you can focus on building your applications.',
    specs: ['99.99% Uptime SLA', 'Automatic Failover', 'Point-in-time Recovery', 'Dedicated CPU/RAM'],
    features: ['Encryption at rest', 'Read Replicas', 'Monitoring Alerts', 'VPC Isolation'],
    price: 'Starting from $120/mo',
    color: '#06b6d4',
  },
  {
    id: 'unifi-6-pro',
    name: 'Ubiquiti UniFi 6 Pro',
    category: 'Networking',
    icon: Network,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    description: 'High-performance WiFi 6 access point for high-density environments.',
    longDescription: 'UniFi 6 Pro is a high-performance WiFi 6 access point designed for large offices and high-density areas. It delivers a total aggregate throughput of up to 5.3 Gbps with its 5 GHz and 2.4 GHz bands.',
    specs: ['WiFi 6 (802.11ax)', '5.3 Gbps Throughput', '300+ Clients', 'PoE+ Powered'],
    features: ['OFDMA & MU-MIMO', 'WPA3 Security', 'IP54 Rated', 'UniFi App Managed'],
    price: 'Starting from $199',
    color: '#ef4444',
  },
  {
    id: 'oracle-19c',
    name: 'Oracle Database 19c',
    category: 'Databases',
    icon: Database,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    description: 'The world\'s most popular relational database for enterprise scale.',
    longDescription: 'Oracle Database 19c is the long-term support release of the Oracle Database 12c and 18c family of products, offering customers the highest level of release stability and longest time frame for support and bug fixes.',
    specs: ['Multitenant Architecture', 'In-Memory Processing', 'Active Data Guard', 'Real Application Clusters'],
    features: ['Advanced Security', 'JSON Support', 'Machine Learning', 'Automatic Indexing'],
    price: 'Custom Licensing',
    color: '#ec4899',
  },
];

export const allSolutions = [...hardwareSolutions, ...softwareSolutions];
