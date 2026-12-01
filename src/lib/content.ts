// Language-neutral content: names, links, technology tags.
// All translatable text lives in src/lib/messages/*.ts

export const SITE = {
  name: 'Ahmadjon Karimov',
  url: 'https://akhmadjon.uz',
  email: 'karimovahmadjon001@gmail.com',
  github: 'https://github.com/Ahmadjonuz',
  // Add these when you have verified links, then render them in components/Answers.tsx (ContactAnswer):
  linkedin: '',
  telegram: '',
};

export type AnswerKey = 'about' | 'exp' | 'proj' | 'skills' | 'net' | 'lin' | 'contact';
export const ANSWER_KEYS: AnswerKey[] = ['about', 'exp', 'proj', 'skills', 'net', 'lin', 'contact'];

export type Level = 'p' | 'k' | 'l'; // p = Primary, k = Practical knowledge, l = Currently learning
export type Skill = [name: string, level: Level];
const mk = (s: string, l: Level): Skill[] => s.split(', ').map((n) => [n, l]);

export const DIRECTIONS = [
  { n: '01', tags: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'Supabase', 'PostgreSQL', 'Git', 'GitHub'] },
  { n: '02', tags: ['OSI Model', 'TCP/IP', 'IPv4', 'Subnetting', 'CIDR', 'DHCP', 'DNS', 'Static routing', 'Switching', 'VLAN', 'Firewall fundamentals', 'FortiGate', 'SD-WAN fundamentals', 'EVE-NG', 'PuTTY'] },
  { n: '03', tags: ['Linux', 'Ubuntu', 'Terminal / CLI', 'Git', 'GitHub', 'Docker (learning)', 'CI/CD (learning)'] },
];

// Skill levels follow the content specification. Change a level here and it updates everywhere.
export const SKILLS: Skill[][] = [
  mk('HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS, shadcn/ui, Framer Motion, Supabase, PostgreSQL, Git, GitHub', 'p'),
  [
    ...mk('OSI Model, TCP/IP, IPv4, Subnetting, Routing, Switching, VLAN, DHCP, DNS, Network Troubleshooting, FortiGate, EVE-NG, PuTTY', 'k'),
    ...mk('SD-WAN Fundamentals', 'l'),
  ],
  [
    ...mk('Linux, Ubuntu, Terminal / CLI, File System Management, User and Permission Management, Process Management, Git, GitHub, Application Deployment', 'k'),
    ...mk('Docker, CI/CD, Bash Scripting', 'l'),
  ],
];

export interface Project {
  name: string;
  live: string;
  repo: string;
  /** Screenshot: put the file in public/images/projects/ (see README). Falls back to a placeholder frame. */
  image: string;
  tech: string[];
}
export const PROJECTS: Project[] = [
  { name: 'Weather App', live: 'https://uz-weather-app.vercel.app/', repo: 'https://github.com/Ahmadjonuz/weather-app', image: '/images/projects/weather-app.png', tech: ['Next.js', 'React', 'JavaScript / TypeScript', 'Tailwind CSS'] },
  { name: 'GreenMark', live: 'https://greenmarkuz.vercel.app/', repo: 'https://github.com/Ahmadjonuz/greenmark', image: '/images/projects/greenmark.png', tech: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion'] },
  { name: 'UZB AI', live: 'https://uzb-ai.vercel.app/', repo: 'https://github.com/Ahmadjon7/UZB-AI', image: '/images/projects/uzb-ai.png', tech: ['Next.js', 'React', 'Supabase', 'OpenAI API', 'Tailwind CSS'] },
];

export interface Lab {
  title: string;
  meta?: string;
  tags: string[];
  /**
   * Real screenshots only. Add a file to public/images/labs/... and list its path here, e.g.
   * shots: ['/images/labs/network/01-topology.png']
   * Nothing is shown until you add paths.
   */
  shots: string[];
}

export const NETWORK_LABS: Lab[] = [
  { title: 'Network Fundamentals & IP Addressing', meta: 'EVE-NG / Windows / Linux', tags: ['OSI Model', 'TCP/IP', 'IPv4', 'Subnet masks', 'CIDR', 'Default gateway', 'Topologies'], shots: [] },
  { title: 'Routing & Switching', meta: 'EVE-NG', tags: ['Ethernet switching', 'MAC learning', 'Static routing', 'Default routes', 'Routing tables', 'VLAN concepts'], shots: [] },
  { title: 'VLAN & Network Segmentation', meta: 'EVE-NG', tags: ['VLANs', 'Access ports', 'Trunk ports', 'Inter-VLAN routing', 'Network isolation'], shots: [] },
  { title: 'FortiGate Firewall Configuration', meta: 'EVE-NG / FortiGate VM', tags: ['Interfaces', 'Static routes', 'Firewall policies', 'NAT concepts', 'Traffic monitoring'], shots: [] },
  { title: 'FortiGate SD-WAN Fundamentals', meta: 'EVE-NG / FortiGate', tags: ['Multiple WAN links', 'Link monitoring', 'Traffic steering', 'Failover concepts'], shots: [] },
  { title: 'Network Troubleshooting', tags: ['ping', 'tracert / traceroute', 'ipconfig', 'ip', 'nslookup', 'route', 'netstat / ss'], shots: [] },
];

export const LINUX_LABS: Lab[] = [
  { title: 'Ubuntu Installation & Configuration', tags: ['pwd', 'ls', 'cd', 'mkdir', 'sudo', 'apt', 'uname', 'df', 'free'], shots: [] },
  { title: 'File System & Permissions', tags: ['ls -l', 'chmod', 'chown', 'chgrp', 'stat', 'find'], shots: [] },
  { title: 'Users & Group Management', tags: ['whoami', 'id', 'useradd', 'usermod', 'groupadd', 'passwd'], shots: [] },
  { title: 'Process & Service Management', tags: ['ps', 'top', 'kill', 'systemctl', 'journalctl', 'uptime'], shots: [] },
  { title: 'Linux Networking', tags: ['ip addr', 'ip route', 'ping', 'ss', 'curl', 'nslookup', 'dig'], shots: [] },
  { title: 'Package Management', tags: ['apt update', 'apt install', 'apt remove', 'dpkg'], shots: [] },
];

export interface Workflow extends Lab {
  kind: 'practical' | 'learning';
  /** true: show the three deployed projects as links instead of tags */
  deployed?: boolean;
}
export const WORKFLOWS: Workflow[] = [
  { title: 'Git & GitHub', kind: 'practical', tags: ['git init', 'git clone', 'git status', 'git add', 'git commit', 'git branch', 'git pull', 'git push'], shots: [] },
  { title: 'Application Deployment', kind: 'practical', deployed: true, tags: [], shots: [] },
  { title: 'Docker Fundamentals', kind: 'learning', tags: ['docker ps', 'docker images', 'docker run', 'docker build', 'docker logs'], shots: [] },
  { title: 'CI/CD Fundamentals', kind: 'learning', tags: ['GitHub Actions (learning)', 'Pipeline stages', 'Build automation'], shots: [] },
  { title: 'Server & Infrastructure Fundamentals', kind: 'learning', tags: ['SSH', 'Users and permissions', 'Firewall basics', 'Web server concepts', 'Reverse proxy concepts'], shots: [] },
];
