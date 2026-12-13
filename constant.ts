import { IProfile } from "./types";

export const profileData: IProfile = {
    hero: {
        greeting: "Hi, I'm",
        name: "Muhammad Ameer Hamza",
        title: "Mechanical Engineer | M.Eng. Renewable Energy Systems",
        subtitle: "I like working out how fluids flow and structures behave, then turning that into designs that actually work. Right now that means CFD, FEA and renewable energy.",
        focus: ["CFD & FEA Simulation", "Thermal-Fluid Systems", "Mechanical Design", "Renewable Energy"],
        highlights: ["Amal Fellowship Awardee", "Industrial Engineering Experience", "Q1 Journal Submission"],
        resume: "", // TODO: add CV PDF path/link, e.g. "/cv.pdf"
        social_links: {
            github: "",
            linkedin: "", // TODO: add LinkedIn profile URL
        },
    },
    stats: [
        { value: 3.15, decimals: 2, suffix: "/ 4.00", text: "", label: "CGPA in B.E. Mechanical Engineering, NUST" },
        { value: 15, decimals: 0, suffix: "", text: "", label: "departments I trained across at Peoples Steel Mills" },
        { value: 13, decimals: 0, suffix: "", text: "", label: "engineers in the team I coordinated as shift in-charge" },
        { value: 0, decimals: 0, suffix: "", text: "Q1", label: "journal (Physics of Fluids) where my CFD paper is under review" },
    ],
    about: {
        description: "I'm a mechanical engineer who enjoys understanding why things flow, bend and break, and then designing them better. Right now I'm doing my M.Eng. in Renewable Energy Systems at Hochschule Nordhausen in Germany. Before that I spent time on the shop floor of a steel mill, helping commission equipment, fixing mechanical problems and tracing them back to their root cause with a team around me. On the simulation side I work with CFD, fluid-structure interaction and FEA in ANSYS Fluent, ANSYS Mechanical, LS-DYNA and COMSOL, along with MATLAB/Simulink and SolidWorks. When a problem needs it, I also reach for Power BI, C++ and Python (basics). What pulls me in most is simulation, mechanical design, renewable energy and research.",
        expertise: [
            { icon: "Wind", title: "CFD & FEA", skills: ["ANSYS Fluent", "ANSYS Mechanical", "LS-DYNA"] },
            { icon: "Layers", title: "Multiphysics", skills: ["COMSOL"] },
            { icon: "PenTool", title: "CAD & Design", skills: ["SolidWorks"] },
            { icon: "Code2", title: "Programming", skills: ["MATLAB/Simulink", "C++", "Python (Basics)"] },
            { icon: "BarChart3", title: "Data & Productivity", skills: ["Power BI", "Advanced PowerPoint", "AI Tools"] },
            { icon: "Thermometer", title: "Thermal Engineering", skills: ["Heat Transfer", "Thermal-Fluid Analysis"] },
            { icon: "Zap", title: "Energy Systems", skills: ["Renewable Energy Systems", "SOFC Modelling"] },
            { icon: "Wrench", title: "Industrial Engineering", skills: ["Commissioning", "Maintenance", "Troubleshooting"] },
        ],
    },
    experiences: [
        {
            title: "Executive Mechanical Maintenance Engineer",
            company: "Peoples Steel Mills Ltd. – Karachi, Pakistan",
            period: "August 2026 – November 2026",
            description: "",
            highlights: [],
            skills: [],
        },
        {
            title: "Graduate Trainee Engineer",
            company: "Peoples Steel Mills Ltd. – Karachi, Pakistan",
            period: "August 2025 – August 2026",
            description: "",
            highlights: [
                "Took part in commissioning the INTECO Titanium Vacuum Arc Remelting (VAR) plant.",
                "Supported the commissioning of plasma welding and compact pressing equipment.",
                "Trained across 15 departments to see how the whole plant fits together.",
                "Got hands-on with ESR, VIM and VAR processes, annealing furnaces, and hydraulic and pneumatic systems.",
                "Did mechanical troubleshooting and helped with root-cause analysis.",
                "Coordinated engineering activities as shift in-charge within a 13-member engineering team.",
            ],
            skills: [],
        },
    ],
    // TODO: add dates, departments and technical responsibilities for each internship
    internships: [
        { title: "Service Engineering Internship – 8 weeks", company: "Volvo Penta", period: "", description: "", highlights: [], skills: [] },
        { title: "Production Engineering Internship", company: "Atlas Honda", period: "", description: "", highlights: [], skills: [] },
        { title: "Engineering Internship", company: "SSGC", period: "", description: "", highlights: [], skills: [] },
    ],
    projects: [
        {
            title: "CFD Modeling of Blood Flow through a Stenosed Carotid Artery",
            description: "I simulated pulsatile blood flow through carotid arteries with 25%, 50% and 75% stenosis, using non-Newtonian blood rheology to see how the severity of the narrowing changes the flow.",
            images: [], // add screenshots/CAD renders, e.g. "/assets/projects/xyz.png"
            technologies: ["ANSYS Fluent", "CFD", "FSI", "Non-Newtonian Fluid Mechanics"],
            objective: "",
            contribution: "",
            methodology: "",
            results: "",
            report: "",
            links: { live: "", github: "" },
        },
        {
            title: "Industrial Equipment Commissioning & Maintenance",
            description: "Hands-on commissioning and mechanical maintenance of industrial equipment at Peoples Steel Mills Ltd., from commissioning to day-to-day troubleshooting.",
            images: [], // add screenshots/CAD renders, e.g. "/assets/projects/xyz.png"
            technologies: ["Mechanical Systems", "Manufacturing", "Troubleshooting"],
            objective: "",
            contribution: "",
            methodology: "",
            results: "",
            report: "",
            links: { live: "", github: "" },
        },
        {
            title: "Vertical Axis Wind Turbine (VAWT)",
            description: "A vertical axis wind turbine project, covering the CAD design and the aerodynamics behind it.",
            images: [], // add screenshots/CAD renders, e.g. "/assets/projects/xyz.png"
            technologies: ["Renewable Energy", "CAD", "Aerodynamics"],
            objective: "",
            contribution: "",
            methodology: "",
            results: "",
            report: "",
            links: { live: "", github: "" },
        },
        {
            title: "Solid Oxide Fuel Cell Modelling",
            description: "Modelling a solid oxide fuel cell running on biomass, built in MATLAB/Simulink.",
            images: [], // add screenshots/CAD renders, e.g. "/assets/projects/xyz.png"
            technologies: ["MATLAB/Simulink", "Energy Conversion", "Biomass"],
            objective: "",
            contribution: "",
            methodology: "",
            results: "",
            report: "",
            links: { live: "", github: "" },
        },
        {
            title: "Aircraft Aerodynamics – Airfoil and F6 Wing-Body",
            description: "CFD analysis of how air flows around an airfoil and around the F6 wing-body configuration.",
            images: [], // add screenshots/CAD renders, e.g. "/assets/projects/xyz.png"
            technologies: ["CFD", "Aerodynamics", "Flow Analysis"],
            objective: "",
            contribution: "",
            methodology: "",
            results: "",
            report: "",
            links: { live: "", github: "" },
        },
        {
            title: "Structural Analysis and Mechanical Design",
            description: "Structural analysis and mechanical design, done with ANSYS Mechanical, LS-DYNA and SolidWorks.",
            images: [], // add screenshots/CAD renders, e.g. "/assets/projects/xyz.png"
            technologies: ["ANSYS Mechanical", "LS-DYNA", "SolidWorks"],
            objective: "",
            contribution: "",
            methodology: "",
            results: "",
            report: "",
            links: { live: "", github: "" },
        },
    ],
    research: [
        {
            status: "Submitted",
            title: "CFD Modeling of Blood Flow through a Stenosed Carotid Artery under Hyperthermic Conditions",
            tags: ["Computational Fluid Dynamics", "Fluid-Structure Interaction", "Biomedical Fluid Mechanics"],
            overview: "I used CFD to study how blood flows through carotid arteries narrowed by stenosis, under hyperthermic (raised body temperature) conditions, and how the severity of the narrowing changes the haemodynamics.",
            contributions: [
                "Built and analysed carotid artery geometries with 25%, 50% and 75% stenosis.",
                "Ran the CFD simulations in ANSYS Fluent.",
                "Modelled non-Newtonian blood behaviour with the Carreau–Yasuda constitutive model.",
                "Wrote a User-Defined Function (UDF) to implement that blood behaviour.",
                "Studied pulsatile blood flow under hyperthermic conditions.",
                "Applied CFD together with fluid-structure interaction (FSI) modelling.",
                "Analysed velocity distribution, pressure variation, wall shear stress (WSS) and time-averaged wall shear stress (TAWSS).",
            ],
            methods: ["ANSYS Fluent", "CFD", "FSI", "UDF", "Carreau–Yasuda Model"],
            journal: {
                name: "Physics of Fluids",
                ranking: "Q1",
                status: "Submitted; awaiting review outcome.",
                note: "The manuscript has not been accepted or published yet.",
            },
        },
    ],
    fellowship: {
        title: "Amal Career-Prep Fellowship",
        status: "Completed",
        batch: "Batch 383",
        focus: "Professional Development | Practical & Theoretical Training",
        award: "Most Thoughtful Project Work Award",
        learningAreas: [
            "Professional communication and interpersonal skills.",
            "Teamwork and collaboration.",
            "Critical thinking and problem-solving.",
            "SMART goal setting and personal development.",
            "Project planning and spreadsheet-based tracking.",
            "Presentation and professional networking.",
        ],
    },
    // TODO: add actual responsibilities/contributions in each description
    activities: [
        { name: "Team Envision – NUST PNEC", role: "Technical Member", period: "2021–2022", description: "" },
        { name: "Alkhidmat Youth Club", role: "Former Member", period: "", description: "" },
        { name: "Misri Educational Society", role: "Administrative Member", period: "", description: "" },
    ],
    education: [
        {
            degree: "M.Eng. Renewable Energy Systems",
            institution: "Hochschule Nordhausen, Germany",
            campus: "",
            period: "Winter Semester 2026/27 – Present",
            grade: "",
            gradeLabel: "",
        },
        {
            degree: "B.E. Mechanical Engineering",
            institution: "National University of Sciences and Technology (NUST)",
            campus: "Pakistan Navy Engineering College (PNEC), Pakistan",
            period: "2021–2025",
            grade: "3.15 / 4.00",
            gradeLabel: "Cumulative Grade Point Average (CGPA)",
        },
    ],
    contact: {
        email: "ameer.hamza.mecheng@gmail.com",
        phone: "+49 176 39045317",
        address: "Nordhausen, 99734, Germany",
        website: "https://hamzaameer.vercel.app",
    },
    year: new Date().getFullYear(),
};
