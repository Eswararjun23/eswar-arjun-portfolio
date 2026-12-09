from app.models import ProfileInfo, ProjectItem, SkillItem, SocialLinks

GITHUB_USERNAME = "Eswararjun23"

PROFILE = ProfileInfo(
    name="Eswar Arjun",
    handle="@Eswararjun23",
    role="Frontend Developer & UI/UX Designer",
    tagline="Turning ideas into clean, interactive web experiences.",
    bio=(
        "I'm a passionate frontend developer and UI/UX designer focused on building "
        "simple, modern, and useful digital products that solve real-world problems. "
        "From multilingual voice-first apps to instant utility tools, I love crafting "
        "fast, accessible interfaces."
    ),
    location="India",
    avatar_url="https://raw.githubusercontent.com/Eswararjun23/Eswar-portfolio/main/meh.jpeg",
    logo_url="https://raw.githubusercontent.com/Eswararjun23/Eswar-portfolio/main/ea.jpeg",
    available_for_work=True,
    social=SocialLinks(
        github="https://github.com/Eswararjun23",
        linkedin="https://www.linkedin.com/in/eswar-arjun-matta-651a5a3ab/",
        email="eswararjunmatta@gmail.com",
    ),
)

SKILLS: list[SkillItem] = [
    SkillItem(name="React", category="Frontend", level="Core"),
    SkillItem(name="TypeScript", category="Frontend", level="Core"),
    SkillItem(name="JavaScript", category="Frontend", level="Core"),
    SkillItem(name="HTML5 & CSS3", category="Frontend", level="Core"),
    SkillItem(name="Tailwind CSS", category="Frontend", level="Core"),
    SkillItem(name="UI/UX Design", category="Design", level="Core"),
    SkillItem(name="Responsive Design", category="Design", level="Core"),
    SkillItem(name="Python", category="Backend & Core", level="Intermediate"),
    SkillItem(name="FastAPI", category="Backend & Core", level="Intermediate"),
    SkillItem(name="Java", category="Backend & Core", level="Intermediate"),
    SkillItem(name="C Programming", category="Backend & Core", level="Intermediate"),
    SkillItem(name="SQL", category="Backend & Core", level="Intermediate"),
    SkillItem(name="Git & GitHub", category="Tooling", level="Core"),
]

CURATED_PROJECTS: list[ProjectItem] = [
    ProjectItem(
        id="shopnote",
        name="shopnote",
        title="ShopNote — Voice-First Digital Khata",
        description=(
            "A voice-first digital ledger for small shopkeepers in India supporting "
            "English, Hindi (हिन्दी), and Telugu (తెలుగు) with zero external API keys."
        ),
        highlights=[
            "Browser Speech Recognition & Text-to-Speech",
            "Rule-based multilingual NLP parser (EN / HI / TE)",
            "Offline-first localStorage ledger tracking",
        ],
        tags=["JavaScript", "Web Speech API", "Multilingual", "Node.js"],
        category="Full-Stack / Voice AI",
        github_url="https://github.com/Eswararjun23/shopnote",
        featured=True,
        language="JavaScript",
    ),
    ProjectItem(
        id="cricket-scorer",
        name="cricket-scorer",
        title="Cricket Scorer",
        description=(
            "A free, zero-login online cricket match scorer built for local and "
            "tournament players to track runs, wickets, overs, and live match stats."
        ),
        highlights=[
            "Instant access with no sign-up required",
            "Ball-by-ball scoring & over tracking",
            "Mobile-friendly pitch-side layout",
        ],
        tags=["HTML", "CSS", "JavaScript", "Sports Tech"],
        category="Web App",
        github_url="https://github.com/Eswararjun23/cricket-scorer",
        featured=True,
        language="HTML",
    ),
    ProjectItem(
        id="qr-code-maker",
        name="qr-code-maker",
        title="QR Code Maker",
        description=(
            "Generate clean, scannable QR codes from text, URLs, and images in seconds "
            "with an intuitive instant-preview interface."
        ),
        highlights=[
            "Supports text, links, and image payloads",
            "Instant client-side QR generation",
            "One-click download",
        ],
        tags=["HTML", "CSS", "JavaScript", "Utility"],
        category="Utility Tool",
        github_url="https://github.com/Eswararjun23/qr-code-maker",
        live_url="https://qr-code-maker-eight.vercel.app/",
        featured=True,
        language="JavaScript",
    ),
    ProjectItem(
        id="fileley",
        name="fileley",
        title="Fileley",
        description=(
            "A student-focused document sharing and library platform designed to make "
            "academic notes and study materials easy to organize and access."
        ),
        highlights=[
            "Clean document library & categorization",
            "Built for fast student access",
            "Responsive layout across devices",
        ],
        tags=["HTML", "CSS", "JavaScript", "EdTech"],
        category="Web Platform",
        github_url="https://github.com/Eswararjun23/fileley",
        live_url="https://fileley.vercel.app/",
        featured=True,
        language="HTML",
    ),
    ProjectItem(
        id="resumeleyy",
        name="resumeleyy",
        title="Resumeleyy",
        description=(
            "A streamlined resume builder that helps students and job seekers craft "
            "clean, professional resumes in minutes."
        ),
        highlights=[
            "Structured resume sections & live preview",
            "Minimal, distraction-free UI",
            "Print & export ready",
        ],
        tags=["HTML", "CSS", "JavaScript", "Productivity"],
        category="Web App",
        live_url="https://resumeleyy.netlify.app/",
        featured=True,
        language="HTML",
    ),
    ProjectItem(
        id="orderley",
        name="orderley",
        title="Orderley",
        description=(
            "A theatre food-ordering concept where moviegoers scan their seat QR "
            "and order snacks directly to their seat without missing the film."
        ),
        highlights=[
            "Seat-based QR ordering flow",
            "Fast menu browsing & cart UX",
            "Designed for mobile-first cinema experiences",
        ],
        tags=["HTML", "CSS", "JavaScript", "UI/UX Concept"],
        category="UI/UX & Web App",
        live_url="https://orderley.vercel.app/",
        featured=False,
        language="HTML",
    ),
    ProjectItem(
        id="soc-project",
        name="soc_project",
        title="SOC Project",
        description=(
            "Web interface and structured template showcase built for a Security "
            "Operations Center (SOC) academic project."
        ),
        highlights=[
            "Structured web layout",
            "Project documentation & template",
        ],
        tags=["HTML", "Web Design"],
        category="Academic",
        github_url="https://github.com/Eswararjun23/soc_project",
        featured=False,
        language="HTML",
    ),
]
