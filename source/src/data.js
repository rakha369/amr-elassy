import ghazl from './assets/ghazl.png'
import rak from './assets/rak.png'
import twoa from './assets/twoa.png'
import zulfi from './assets/zulfi.png'
import innova from './assets/innova.png'
import g1 from './assets/gallery/g1.jpg'
import g2 from './assets/gallery/g2.jpg'
import g3 from './assets/gallery/g3.jpg'
import g4 from './assets/gallery/g4.jpg'
import g5 from './assets/gallery/g5.jpg'
import g6 from './assets/gallery/g6.jpg'
import g7 from './assets/gallery/g7.jpg'
import g8 from './assets/gallery/g8.jpg'
import g9 from './assets/gallery/g9.jpg'

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/amr-elassy-6a3b7a332/',
  facebook: 'https://www.facebook.com/ScoutAmrElasy',
  email: 'amrelassy651@gmail.com',
  phone: '+20 106 030 8153',
  tel: 'tel:+201060308153',
}

export const ORGS = [
  { name: 'Ghazl El Mahalla SC', role: 'Head Scout & First-Team Data Analyst', logo: ghazl, url: 'https://ghazlelmahalla.com/' },
  { name: 'RakTech Sports', role: 'Co-Founder & CEO', logo: rak, url: 'https://eg.linkedin.com/company/rak-tech-15' },
  { name: 'innovaDigits', role: 'Sports Consultant', logo: innova, url: 'https://innovadigits.com/', bg: '#7352f2' },
  { name: '2A Sports', role: 'Football Scout & Agent', logo: twoa, url: 'https://www.transfermarkt.com/2a-sport/beraterfirma/berater/10700', bg: '#000' },
  { name: 'Al-Zulfi FC', role: 'Scouting & Recruitment Advisory', logo: zulfi, url: 'https://en.wikipedia.org/wiki/Al-Zulfi_FC' },
]

export const STATS = [
  { v: 7, suffix: '+', label: 'Years in scouting' },
  { v: 45, label: 'Players nominated' },
  { v: 8, label: 'Signings worked on' },
  { v: 40, label: 'Active players managed' },
]

export const CAREER = [
  { min: "88'", title: 'Head Scout & First-Team Data Analyst', org: ORGS[0], meta: '2025/26 – 2026/27 · Egypt · Egyptian Premier League',
    points: ['Lead first-team scouting operations and data analysis across two consecutive seasons, combining statistical profiling with live and video evaluation.',
      ['Identified, evaluated and nominated ', '45 players', ' for first-team recruitment through data-backed shortlists and comparative scouting reports.'],
      'Worked directly on executing key first-team signings, including Hazem Askary, Abdel Rahman Shika, Jimmy Mwanga, Rahim Shomari and Abdel Fattah Sheta.'],
    tags: ['First-Team Recruitment', 'Shortlists', 'Scouting Reports'] },
  { min: "80'", title: 'Co-Founder & CEO', org: ORGS[1], meta: 'January 2025 – Present · Egypt',
    points: ['Lead company management, commercial strategy and business development for a football analytics and scouting company serving clubs and individual players.',
      ['Manage contract and onboarding agreements for ', '40 active players', ' in Egypt and abroad, overseeing their technical evaluations and performance analysis.'],
      'Build and manage partnerships with clubs, agents and players, and direct the delivery of the company’s analytics and reporting services (SAM and PATA).'],
    tags: ['Management', 'Contracts', 'Partnerships'] },
  { min: "72'", title: 'Sports Consultant — Saudi Club Acquisition Project', org: ORGS[2], meta: 'Egypt',
    points: ['Led the sporting strategy in direct collaboration with the investor for a ministry-led football club privatisation and acquisition bid in Saudi Arabia.',
      'Served on the consulting team contracted by the investor to structure, prepare and submit the official technical acquisition proposal to the Ministry.'],
    tags: ['Club Acquisition', 'Sporting Strategy'] },
  { min: "55'", title: 'Football Scout & Agent', org: ORGS[3], meta: '2024 – 2025 · Egypt · FIFA-licensed agency',
    points: ['Identified talent and managed player profiling, club liaison and contract negotiations at a FIFA-licensed sports agency.',
      ['Collaborated directly with Ahmed Omar on recruitment and representation mandates, completing ', '3 player signings', '.']],
    tags: ['Player Representation', 'Negotiation'] },
  { min: "10'", title: 'Freelance Scout', org: { name: 'Independent Scouting' }, meta: '2018 – 2024 · Egypt',
    points: ['Scouted Egyptian Second and Third Division and youth competitions through live observation to identify overlooked talent.',
      'Delivered scouting reports to local and international agencies and Premier League clubs that led to successful transfers of young players.'],
    tags: ['Live Scouting', 'Lower Divisions', 'Youth'] },
]

export const DEALS = [
  { lab: 'First team', title: 'Ghazl El Mahalla signings', who: 'Egyptian Premier League', logo: ghazl,
    text: 'Key first-team signings worked on directly, from 45 nominated players.',
    sheet: ['Hazem Askary', 'Abdel Rahman Shika', 'Jimmy Mwanga', 'Rahim Shomari', 'Abdel Fattah Sheta'], reports: ['Jimmy Mwanga', 'Abdel Fattah Sheta'] },
  { lab: 'Scouting highlight', title: 'Ben Malango → Al-Zulfi FC', who: 'January 2026 transfer window · Saudi Arabia', logo: zulfi,
    text: 'Scouted and recommended the striker ahead of the window. After signing, he finished as the club’s top scorer.', big: 10, bigLabel: 'goals after signing' },
  { lab: 'Agency', title: '3 player signings', who: '2A Sports · with Ahmed Omar', logo: twoa, dark: true,
    text: 'Completed through recruitment and representation mandates at a FIFA-licensed agency.', big: 3, bigLabel: 'signings completed' },
  { lab: 'Advisory', title: 'Saudi club acquisition bid', who: 'innovaDigits · for the investor', logo: innova, purple: true,
    text: 'Led the sporting strategy and helped structure and submit the official technical acquisition proposal to the Ministry for a club privatisation.' },
]

// Scouting reports — written from Amr's original reports
export const REPORTS = [
  {
    id: 'sheta',
    name: 'Abdel Fattah Sheta',
    full: 'Abdel Fattah Ashraf Sheta (“Taha”)',
    role: 'Defensive midfielder (No. 6)',
    outcome: 'Signed by Ghazl El Mahalla SC',
    zone: { x: -0.24, y: 0, label: 'DM' },
    facts: [['Age', '24 (born 2002)'], ['Position', 'Defensive midfielder (6)'], ['Club at report', 'Kahrabaa Ismailia'], ['Pathway', 'Maleyat Kafr El Zayat → El Gouna → Proxy → Kahrabaa Ismailia']],
    season: [['Matches', 23], ['Starts', 18], ['Minutes', 1693]],
    groups: [
      { title: 'Defending', rows: [['Ball recoveries', 66], ['Clearances', 68], ['Tackles', 42], ['Interceptions', 17], ['Duels won', 95]], pct: [['Aerial duels won', 60], ['Ground duels won', 63]] },
      { title: 'Passing & creation', rows: [['Passes', 478], ['Long balls', 50], ['Chances created', 6], ['Assists', 2]], pct: [['Pass accuracy', 75], ['Long-ball accuracy', 32]] },
    ],
    verdict: 'A modern No. 6 who combines solid defensive work with progressive passing to the front line and chance creation. High fitness levels and mobility let him cover large areas in central defensive midfield. Young, and a sound investment for the team.',
    strengths: ['Good defensive output: 66 recoveries, 42 tackles, 68 clearances and 17 interceptions', 'Wins duels on the ground (63%) and in the air (60%)', 'Can also play as a more advanced midfielder', 'Progressive passing to the front line; 6 chances created and 2 assists', 'High fitness and mobility to cover space in central defensive midfield'],
    watch: [],
    path: ['Youth: Maleyat Kafr El Zayat', 'El Gouna', 'Proxy', 'Kahrabaa Ismailia — joined at the start of the current season'],
    videos: ['https://youtu.be/Zq4730gOI5Q'],
  },
  {
    id: 'mwanga',
    name: 'Jimmy Mwanga',
    full: 'Jimmy Andre Emmanuel Mwanga',
    role: 'Centre-forward / Winger',
    outcome: 'Signed by Ghazl El Mahalla SC',
    zone: { x: 0.36, y: 0, label: 'ST' },
    facts: [['Age', '26 (born 1999)'], ['Foot', 'Right'], ['Height', '191 cm'], ['Nationality', 'Ireland · South Africa · DR Congo · Zambia'], ['Status at report', 'Free agent']],
    season: [['Clubs', 14], ['Countries', 6], ['Trial-match goals', '2 in 45′']],
    record: [['Eastern Florida State', 'US college', 21, 12, 2], ['Lewis University', 'US college', 53, 21, 10], ['Merit Alsancak Yeşilova', 'N. Cyprus Premier', 15, 6, null], ['Qingdao Red Lions', 'China, 2nd tier', 15, 2, null], ['Vorwärts Steyr', 'Austria, 3rd tier', 34, 7, null], ['Yenicami AK', 'N. Cyprus Premier', 13, 3, null]],
    verdict: 'A tall, physically strong striker who links play outside the box and works with the wingers in the press. Converted both chances he had in 45 minutes of the trial match against Samanoud. Needs full 90-minute appearances against Premier League or top professional sides before a final verdict.',
    strengths: ['Physical strength and 191 cm frame — very good in contact duels', 'Drops outside the box and talks to team-mates to ask for the ball', 'Good positioning; links with the wingers in the press', 'Good ball control, receiving and laying off outside the penalty area', 'Moves between the centre-backs, with some dribbling ability', 'Confident on direct free-kicks — has scored from them', 'Trial match: 2 chances, 2 goals in 45 minutes (100% conversion)'],
    watch: ['Frequent moves between clubs, mostly on free transfers', 'No experience in African or Arab leagues', 'No consistent run or high numbers in strong leagues', 'Partial Achilles tendon tear in 2023', 'Trial was 45 minutes against Samanoud — needs 90 minutes against Premier League opposition'],
    path: ['Born in Johannesburg; moved to Ireland aged six', 'Irish youth football, notably Lucan United', 'Nike Academy (England) at 16 — trials at Manchester City (provisional approval) and Huddersfield Town', 'Two years at Eastern Florida State, then Lewis University (Chicago), studying business and sports management', 'Aged 21: trial in Athens, then signed for Olympiakos Lympion (Cyprus, 2nd tier)', 'Bruck/Leitha (Austria) — also played at right-back', 'Ormideia (Cyprus) — rehabilitated after the 2023 injury', 'Merit Alsancak Yeşilova (Northern Cyprus) in January', 'Qingdao Red Lions (China) — second striker alongside Yaya Sanogo', 'Vorwärts Steyr (Austria) — hat-trick in 10 minutes in March 2024', 'Yenicami AK (Northern Cyprus) — 3 goals, second-highest running distance in the team'],
    videos: ['https://youtu.be/QK2E-8rbYqw', 'https://youtu.be/xQ33yEmbNk4', 'https://youtu.be/Ir7xFWwp1-o'],
  },
]

export const SKILLS = [
  { t: 'Scouting & Recruitment', i: 'eye', p: ['Talent Identification', 'First-Team & Squad Profiling', 'Transfer Shortlisting', 'Cross-Market Scouting'] },
  { t: 'Data & Performance Analysis', i: 'bar', p: ['Football Data Analytics', 'Tactical & Technical Analysis', 'Opposition Analysis', 'Video Tagging & Reporting'] },
  { t: 'Contracts & Advisory', i: 'pen', p: ['Player Representation', 'Contract Structuring', 'Negotiation', 'Club Acquisition Strategy'] },
  { t: 'Football Platforms', i: 'ball', p: ['Wyscout', 'InStat', 'Transfermarkt', 'SofaScore', 'FotMob', 'Soccerway', 'BeSoccer', 'Flashscore', 'SAM', 'PATA'] },
  { t: 'Data Tools', i: 'db', p: ['Excel', 'SQL', 'Python', 'Power BI', 'Tableau'] },
  { t: 'Management', i: 'brief', p: ['Company Leadership', 'Business Development', 'Club Partnerships', 'Player Onboarding'] },
  { t: 'Soft Skills', i: 'user', p: ['Leadership', 'Negotiation', 'Stakeholder Communication', 'Relationship Building', 'Decision-Making Under Pressure', 'Presentation & Reporting', 'Teamwork'] },
]

export const EDU = [
  { i: 'cap', t: 'B.Sc. Electronics & Communication Engineering', o: 'Misr Higher Institute for Engineering and Technology', ou: 'https://www.linkedin.com/school/misr-higher-institute-for-engineering-and-technology/', d: 'Graduation project graded Excellent and funded by ITIDA’s ITAC programme.', when: '2019 – 2024' },
  { i: 'db', t: 'Data Analysis Diploma', o: 'National Telecommunication Institute (NTI)', ou: 'https://www.nti.sci.eg/', d: 'Python, SQL, statistics, ETL and visualisation with Power BI and Tableau.', link: ['Certificate', 'https://drive.google.com/file/d/117Nff_t1iK6nGtNoDNjVoYqCIh_ESNg4/view?usp=sharing'], when: 'Nov 2024' },
  { i: 'bar', t: 'Data & Business Analysis Diploma', o: 'Tech Mind', d: 'KPI definition and dashboards for sports and finance.', link: ['View', 'https://www.linkedin.com/posts/amr-elassy-6a3b7a332_dataanalytics-businessanalysis-sql-activity-7297241044587270145-vNcR'], when: 'Feb 2025' },
]

export const GALLERY = [
  { src: g4, pos: '50% 60%', cap: 'Ghazl El Mahalla Stadium', tag: 'Ghazl El Mahalla' },
  { src: g1, pos: '72% 50%', cap: 'Al Ahly SC', tag: 'Club visits' },
  { src: g6, pos: '78% 45%', cap: 'Presenting RakTech Sports', tag: 'RakTech' },
  { src: g7, pos: '50% 30%', cap: 'Egyptian Cup final celebrations', tag: 'Match day' },
  { src: g5, pos: '80% 40%', cap: 'Right to Dream Egypt', tag: 'Academy visits' },
  { src: g3, pos: '50% 60%', cap: 'Al Ahly SC trophy room', tag: 'Club visits' },
  { src: g9, pos: '50% 35%', cap: 'Ghazl El Mahalla Football Company', tag: 'Ghazl El Mahalla' },
  { src: g2, pos: '0% 30%', cap: 'At an official sports event', tag: 'Events' },
  { src: g8, pos: '50% 50%', cap: 'Right to Dream Egypt', tag: 'Academy visits' },
]
