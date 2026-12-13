export interface IHero {
    greeting: string;
    name: string;
    title: string;
    subtitle: string;
    focus: string[];
    highlights: string[];
    resume: string; // PDF/CV link; button is hidden while empty
    social_links: {
        github: string; // icon is hidden while empty
        linkedin: string; // icon is hidden while empty
    },
}

export interface IExpertiseSection {
    icon: string;
    title: string;
    skills: string[];
}

export interface IAbout {
    description: string;
    expertise: IExpertiseSection[];
}

// Used for both professional experience and internships. Empty fields are not rendered.
export interface IExperience {
    title: string;
    company: string;
    period: string;
    description: string;
    highlights: string[];
    skills: string[];
}

// Empty fields (images, objective, contribution, results, report, links) are not rendered.
export interface IProject {
    title: string;
    description: string;
    images: string[];
    technologies: string[];
    objective: string;
    contribution: string;
    methodology: string;
    results: string;
    report: string;
    links: {
        live: string;
        github: string;
    };
}

export interface IResearch {
    status: string;
    title: string;
    tags: string[];
    overview: string;
    contributions: string[];
    methods: string[];
    journal: {
        name: string;
        ranking: string;
        status: string;
        note: string;
    };
}

export interface IFellowship {
    title: string;
    status: string;
    batch: string;
    focus: string;
    award: string;
    learningAreas: string[];
}

export interface IActivity {
    name: string;
    role: string;
    period: string;
    description: string;
}

export interface IEducation {
    degree: string;
    institution: string;
    campus: string;
    period: string;
    grade: string;
    gradeLabel: string;
}

export interface IContact {
    email: string;
    phone: string;
    address: string;
    website: string;
}

export interface IStat {
    value: number;
    decimals: number;
    suffix: string;
    text: string; // shown instead of the animated number when set
    label: string;
}

export interface IProfile {
    hero: IHero;
    stats: IStat[];
    about: IAbout;
    experiences: IExperience[];
    internships: IExperience[];
    projects: IProject[];
    research: IResearch[];
    fellowship: IFellowship;
    activities: IActivity[];
    education: IEducation[];
    contact: IContact;
    year: Number;
}
