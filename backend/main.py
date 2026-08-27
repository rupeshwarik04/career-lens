from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI(title="Career Lens API")


# ============================================================
# CORS CONFIGURATION
# ============================================================

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# REQUEST MODEL
# ============================================================

class CareerRequest(BaseModel):
    skills: str


# ============================================================
# CAREER SKILL DATABASE
# ============================================================

CAREERS = {
    "Data Scientist": {
        "skills": [
            "python",
            "sql",
            "machine learning",
            "statistics",
            "pandas",
            "numpy"
        ]
    },

    "Frontend Developer": {
        "skills": [
            "html",
            "css",
            "javascript",
            "react",
            "typescript"
        ]
    },

    "Backend Developer": {
        "skills": [
            "python",
            "java",
            "node.js",
            "fastapi",
            "sql",
            "rest api"
        ]
    },

    "Machine Learning Engineer": {
        "skills": [
            "python",
            "machine learning",
            "deep learning",
            "tensorflow",
            "pytorch",
            "numpy"
        ]
    },

    "Full Stack Developer": {
        "skills": [
            "html",
            "css",
            "javascript",
            "react",
            "node.js",
            "sql",
            "rest api"
        ]
    }
}


# ============================================================
# LEARNING ROADMAPS
# ============================================================

ROADMAPS = {
    "Data Scientist": {
        "statistics": "Learn probability, statistics, and hypothesis testing.",
        "pandas": "Learn data manipulation and analysis using Pandas.",
        "numpy": "Learn numerical computing and array operations using NumPy.",
        "deep learning": "Learn neural networks and deep learning fundamentals."
    },

    "Frontend Developer": {
        "typescript": "Learn TypeScript fundamentals, types, interfaces, and generics.",
        "javascript": "Strengthen JavaScript fundamentals, ES6+, and asynchronous programming.",
        "react": "Learn React components, hooks, state management, and routing."
    },

    "Backend Developer": {
        "python": "Strengthen Python fundamentals and object-oriented programming.",
        "fastapi": "Learn FastAPI routing, validation, authentication, and REST APIs.",
        "sql": "Learn relational databases, SQL queries, joins, and database design.",
        "rest api": "Learn REST API design, HTTP methods, status codes, and API security."
    },

    "Machine Learning Engineer": {
        "machine learning": "Learn supervised and unsupervised machine learning algorithms.",
        "deep learning": "Learn neural networks, CNNs, and modern deep learning.",
        "tensorflow": "Learn how to build and train models using TensorFlow.",
        "pytorch": "Learn PyTorch tensors, neural networks, and model training."
    },

    "Full Stack Developer": {
        "javascript": "Strengthen JavaScript fundamentals and modern ES6+ features.",
        "react": "Learn React components, hooks, state management, and routing.",
        "node.js": "Learn Node.js backend development and asynchronous programming.",
        "sql": "Learn databases, SQL queries, and database design.",
        "rest api": "Learn how to design and consume REST APIs."
    }
}


# ============================================================
# SKILL NORMALIZATION
# ============================================================

def normalize_skill(skill):
    """
    Convert different ways of writing a skill
    into one standard format.
    """

    skill = skill.strip().lower()

    aliases = {
        "js": "javascript",
        "javascript": "javascript",

        "reactjs": "react",
        "react.js": "react",

        "ts": "typescript",

        "node": "node.js",
        "nodejs": "node.js",

        "ml": "machine learning",

        "dl": "deep learning",

        "python3": "python",

        "rest": "rest api",
        "restful api": "rest api",

        "postgres": "sql",
        "mysql": "sql",
        "mysql database": "sql",

        "numpy": "numpy",
        "pandas": "pandas",

        "tensorflow": "tensorflow",
        "pytorch": "pytorch"
    }

    return aliases.get(skill, skill)


# ============================================================
# ROOT ENDPOINT
# ============================================================

@app.get("/")
def root():
    return {
        "message": "Career Lens API is running"
    }


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy"
    }


# ============================================================
# CAREER ANALYSIS
# ============================================================

@app.post("/api/analyze")
def analyze_career(request: CareerRequest):

    # --------------------------------------------------------
    # 1. Normalize and clean user's skills
    # --------------------------------------------------------

    user_skills = [
        normalize_skill(skill)
        for skill in request.skills.split(",")
        if skill.strip()
    ]

    # --------------------------------------------------------
    # 2. Remove duplicate skills
    # --------------------------------------------------------

    user_skills = list(dict.fromkeys(user_skills))

    # --------------------------------------------------------
    # 3. Validate input
    # --------------------------------------------------------

    if not user_skills:
        raise HTTPException(
            status_code=400,
            detail="Please enter at least one skill."
        )

    # --------------------------------------------------------
    # 4. Variables for best career
    # --------------------------------------------------------

    best_career = None
    best_score = 0
    best_matched_skills = []

    # Store scores for every career
    career_matches = []

    # --------------------------------------------------------
    # 5. Compare user's skills with every career
    # --------------------------------------------------------

    for career, career_data in CAREERS.items():

        matched_skills = [
            skill
            for skill in career_data["skills"]
            if skill in user_skills
        ]

        # Calculate percentage match
        score = round(
            (len(matched_skills) / len(career_data["skills"])) * 100
        )

        # Store career score
        career_matches.append({
            "career": career,
            "match_score": score
        })

        # Check whether this is the best career so far
        if score > best_score:
            best_score = score
            best_career = career
            best_matched_skills = matched_skills

    # --------------------------------------------------------
    # 6. Sort careers from highest match to lowest match
    # --------------------------------------------------------

    career_matches.sort(
        key=lambda x: x["match_score"],
        reverse=True
    )

    # --------------------------------------------------------
    # 7. Find missing skills for the best career
    # --------------------------------------------------------

    missing_skills = [
        skill
        for skill in CAREERS[best_career]["skills"]
        if skill not in user_skills
    ]

    # --------------------------------------------------------
    # 8. Create personalized roadmap
    # --------------------------------------------------------

    roadmap = []

    for skill in missing_skills:

        recommendation = ROADMAPS.get(
            best_career,
            {}
        ).get(
            skill,
            f"Learn {skill} to improve your skills for this career."
        )

        roadmap.append({
            "skill": skill,
            "recommendation": recommendation
        })

    # --------------------------------------------------------
    # 9. Return complete analysis
    # --------------------------------------------------------

    return {
        "career": best_career,
        "match_score": best_score,
        "skills": user_skills,
        "matched_skills": best_matched_skills,
        "missing_skills": missing_skills,
        "roadmap": roadmap,
        "career_matches": career_matches
    }