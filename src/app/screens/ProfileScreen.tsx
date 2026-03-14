import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Mail, Linkedin, Github, ExternalLink, Award, Briefcase, GraduationCap, Sparkles } from "lucide-react";

export function ProfileScreen() {
  const profile = {
    name: "Rasak Akorede",
    location: "Lagos, Nigeria",
    email: "korederasak89@gmail.com",
    linkedin: "linkedin.com/in/akorede-rasak",
    github: "github.com/korede123-tech",
    portfolio: "https://drive.google.com/file/d/1HQWgs29Uv9MsJYeAU79GhrGUF6F1TwWl/view",
  };

  const researchInterests = [
    "Multimodal generative systems",
    "Real-time voice synthesis and cloning",
    "Ethical AI for cultural preservation",
    "Spatial computing and XR",
    "Rapid AI prototyping",
  ];

  const skills = {
    languages: ["JavaScript / TypeScript", "Python", "C# (Unity)"],
    aiMl: ["OpenAI models", "ElevenLabs voice systems", "MediaPipe", "Hugging Face", "Generative AI systems"],
    xrGraphics: ["Three.js", "WebXR", "A-Frame", "MindAR", "Unity XR Toolkit", "GLSL"],
    audioVision: ["Web Audio API", "Tone.js", "Photogrammetry", "Spatial sound"],
    dataAutomation: ["Puppeteer", "Spotify API", "Twitter/X API", "Last.fm API", "OAuth", "Headless scraping"],
  };

  const projects = [
    {
      title: "AfroMetrics – Voice First Music Intelligence System",
      description: "Real-time global music tracking system using Three.js and WebGL.",
    },
    {
      title: "Digital Intelligence @ Mavin Records",
      description: "Puppeteer scraping system analyzing social conversation volume.",
    },
    {
      title: "Bisi Silva Ethical Voice Project",
      description: "AI voice recreation built with ElevenLabs and OpenAI.",
    },
    {
      title: "Unseen Scars VR",
      description: "Speech-to-speech trauma testimony system inside Oculus Quest VR.",
    },
    {
      title: "Neural Face Constellation Tracker",
      description: "MediaPipe FaceMesh visual system running in browser at 60 fps.",
    },
    {
      title: "WebAR Music Activations",
      description: "AR experiences for Wizkid 'Essence' and Asake 'Joha'.",
    },
    {
      title: "XR Radiology Simulator",
      description: "AI-powered diagnostic training environment in Unity XR.",
    },
  ];

  const residencies = [
    "Malmö Residency (Sweden)",
    "CCA Lagos Residency",
    "Ripples and the In-Between Residency",
    "Dreaming New Worlds Fellowship",
    "70 Years of Music in Nigeria Residency",
  ];

  const awards = [
    "AI Nigeria Hackathon – 1st Place",
    "COP28 Hack for Earth – Winner",
    "AR/VR Africa Metathon – 1st Runner-up",
    "Global Changemaker Award",
  ];

  const education = [
    {
      institution: "University of the People",
      degree: "B.Sc Computer Science",
    },
    {
      institution: "ALX Africa / Holberton School",
      degree: "Software Engineering Fellowship",
    },
  ];

  return (
    <MobileContainer>
      <div className="h-full flex flex-col bg-background">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-accent text-white px-4 py-8">
          <div className="mb-4">
            <h2 className="text-3xl mb-1">{profile.name}</h2>
            <p className="text-sm text-white/80">{profile.location}</p>
          </div>
          
          <div className="space-y-2">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-sm text-white/90 hover:text-white">
              <Mail className="w-4 h-4" />
              <span>{profile.email}</span>
            </a>
            <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/90 hover:text-white">
              <Linkedin className="w-4 h-4" />
              <span>{profile.linkedin}</span>
            </a>
            <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/90 hover:text-white">
              <Github className="w-4 h-4" />
              <span>{profile.github}</span>
            </a>
            <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/90 hover:text-white">
              <ExternalLink className="w-4 h-4" />
              <span>Portfolio</span>
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6 pb-20">
          {/* AI Info */}
          <Card className="p-4 mb-6 bg-accent/10 border-accent/20">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-accent mb-2">AI Profile Analysis</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The AI uses this profile to analyze opportunities online, compare them to your experience, and recommend only relevant tech-art, AI, XR, or creative technology residencies.
                </p>
              </div>
            </div>
          </Card>

          {/* Research Interests */}
          <div className="mb-6">
            <h3 className="text-lg mb-3">Research Interests</h3>
            <div className="flex flex-wrap gap-2">
              {researchInterests.map((interest, index) => (
                <Badge key={index} variant="secondary" className="bg-muted border-0">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-6">
            <h3 className="text-lg mb-3">Technical Skills</h3>
            
            <Card className="p-4 mb-3 bg-card">
              <h4 className="font-medium mb-2 text-sm">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-4 mb-3 bg-card">
              <h4 className="font-medium mb-2 text-sm">AI & ML</h4>
              <div className="flex flex-wrap gap-2">
                {skills.aiMl.map((skill, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-4 mb-3 bg-card">
              <h4 className="font-medium mb-2 text-sm">XR & Graphics</h4>
              <div className="flex flex-wrap gap-2">
                {skills.xrGraphics.map((skill, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-4 mb-3 bg-card">
              <h4 className="font-medium mb-2 text-sm">Audio & Vision</h4>
              <div className="flex flex-wrap gap-2">
                {skills.audioVision.map((skill, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-4 bg-card">
              <h4 className="font-medium mb-2 text-sm">Data & Automation</h4>
              <div className="flex flex-wrap gap-2">
                {skills.dataAutomation.map((skill, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Major Projects */}
          <div className="mb-6">
            <h3 className="text-lg mb-3 flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Major Projects
            </h3>
            <div className="space-y-3">
              {projects.map((project, index) => (
                <Card key={index} className="p-4 bg-card">
                  <h4 className="font-medium mb-1">{project.title}</h4>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Residencies */}
          <div className="mb-6">
            <h3 className="text-lg mb-3">Residencies</h3>
            <div className="space-y-2">
              {residencies.map((residency, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <p className="text-sm">{residency}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div className="mb-6">
            <h3 className="text-lg mb-3 flex items-center gap-2">
              <Award className="w-5 h-5" />
              Awards
            </h3>
            <div className="space-y-2">
              {awards.map((award, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <p className="text-sm">{award}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-6">
            <h3 className="text-lg mb-3 flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <Card key={index} className="p-4 bg-card">
                  <h4 className="font-medium mb-1">{edu.institution}</h4>
                  <p className="text-sm text-muted-foreground">{edu.degree}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    </MobileContainer>
  );
}