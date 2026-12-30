import Link from "next/link";
import { ArrowRight, Award, BriefcaseBusiness, ShieldCheck, Sparkles, Users, WandSparkles } from "lucide-react";
import { DevBridgeMark, DevBridgeWordmark } from "@/components/brand/DevBridgeWordmark";
import { Glass } from "@/components/ui/Glass";

export default function Home() {
  return <main className="db-landing">
    <nav className="db-landing-nav">
      <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:10,textDecoration:"none"}}><DevBridgeMark size={36}/><DevBridgeWordmark size={19}/></Link>
      <div className="db-landing-nav-links"><a href="#builders">For builders</a><a href="#startups">For startups</a><a href="#proof">Skill Passport</a><Link href="/demo">Product demo</Link></div>
      <div className="db-landing-actions"><Link href="/login" className="db-secondary-link">Sign in</Link><Link href="/signup" className="db-primary-link">Join DevBridge</Link></div>
    </nav>

    <section className="db-landing-hero">
      <div className="db-hero-pill"><Sparkles size={13}/>Real work → trusted proof → better opportunities</div>
      <h1>Build real.<br/><span>Prove what you can do.</span></h1>
      <p>DevBridge connects startups with verified emerging builders, turns project execution into a living Industry Readiness signal, and helps companies discover talent through evidence instead of claims.</p>
      <div className="db-hero-actions"><Link href="/signup" className="db-primary-link">Start building <ArrowRight size={16}/></Link><Link href="/demo" className="db-secondary-link">Explore the product</Link></div>
      <div className="db-hero-proof"><div><strong>Startup pods</strong><span>Complementary builders, one accountable delivery team</span></div><div><strong>IRRS</strong><span>Multi-dimensional Industry Readiness Ranking System</span></div><div><strong>DevAss AI</strong><span>Scope, match, guide and review with context</span></div></div>
    </section>

    <section className="db-landing-section" id="builders">
      <div className="db-landing-section-head"><div className="db-eyebrow">For emerging builders</div><h2>Your work should speak louder than your college brand.</h2><p>Build with real startups, earn verified evidence, grow multidimensional ranks and carry a Skill Passport that shows how you execute — not only what you claim.</p></div>
      <div className="db-feature-grid"><Feature icon={BriefcaseBusiness} title="Real startup projects" copy="Discover scoped opportunities matched to your skills, availability and growth goals."/><Feature icon={Award} title="Industry Readiness Ranking" copy="Technical, Builder, Startup, Teamwork, Innovation and Reliability signals built from evidence."/><Feature icon={ShieldCheck} title="Digital Skill Passport" copy="A living verified record of projects, deployments, reviews, teamwork and measurable delivery."/></div>
    </section>

    <section className="db-landing-section" id="startups">
      <div className="db-landing-section-head"><div className="db-eyebrow">For startups & organizations</div><h2>Bring the idea. DevBridge helps turn it into execution.</h2><p>Clarify scope with DevAss AI, discover verified talent, assemble balanced project pods, manage milestones and build a repeatable delivery record.</p></div>
      <div className="db-feature-grid"><Feature icon={WandSparkles} title="AI-assisted scoping" copy="Turn a rough founder idea into requirements, risks, milestones and clearer acceptance criteria."/><Feature icon={Users} title="Verified startup pods" copy="Match complementary builders instead of gambling on a single anonymous freelancer."/><Feature icon={ShieldCheck} title="Trust by design" copy="Role-aware authorization, RLS, evidence trails and explicit quality gates protect the platform."/></div>
    </section>

    <section className="db-landing-section" id="proof">
      <Glass className="db-landing-cta"><div className="db-eyebrow">The DevBridge thesis</div><h2>Degrees show education.<br/>DevBridge shows capability.</h2><p>When project outcomes, collaboration, reliability and deployment history become trusted evidence, strong builders can be discovered regardless of college prestige.</p><div className="db-hero-actions"><Link href="/demo/student/feed" className="db-primary-link">See the builder experience <ArrowRight size={16}/></Link><Link href="/demo/startup/dashboard" className="db-secondary-link">See the startup experience</Link></div></Glass>
    </section>
  </main>;
}

function Feature({icon:Icon,title,copy}:{icon:React.ComponentType<{size?:number}>;title:string;copy:string}){return <Glass className="db-feature-card"><div className="db-feature-icon"><Icon size={20}/></div><h3>{title}</h3><p>{copy}</p></Glass>}
