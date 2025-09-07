import { useState, useEffect } from 'react';
import TypingEffect from '@/components/TypingEffect';
import HolographicCard from '@/components/HolographicCard';
import SkillBar from '@/components/SkillBar';
import ProjectCard from '@/components/ProjectCard';
import Badge from '@/components/Badge';
import TechIcon from '@/components/TechIcon';
// Timeline removed - replaced by Learning Journey Stats section
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Download, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import heroPortrait from '@/assets/image.jpg';
import NeuralNetworkBackground from '@/components/NeuralNetworkBackground';
const Index = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const skills = [{
    name: 'Python & SQL',
    level: 95,
    color: 'primary' as const
  }, {
    name: 'TensorFlow & PyTorch',
    level: 90,
    color: 'secondary' as const
  }, {
    name: 'Deep Learning & CNNs',
    level: 85,
    color: 'accent' as const
  }, {
    name: 'Data Science & ML',
    level: 88,
    color: 'primary' as const
  }, {
    name: 'NLP & Computer Vision',
    level: 80,
    color: 'secondary' as const
  }];
  const projects = [{
    title: 'Lane Detection System with Deep Learning',
    description: 'Developed a real-time lane detection system using the CULane dataset, deep learning models, and OpenCV. Integrated the trained model into a Flask-based web app for live video streaming with FPS and performance metrics (accuracy, precision, recall, F1-score). Deployed on Jetson Nano for embedded execution.',
    technologies: ['PyTorch', 'OpenCV', 'Flask', 'Deep Learning', 'Jetson Nano', 'Docker'],
    demoUrl: 'https://drive.google.com/file/d/1br3rNc7CXG3tzLQTGkkGknoJlKDkKOFL/view?usp=drive_link',
    githubUrl: 'https://github.com/surajkaki/Lane-Detection'
  }, {
    title: 'Movie Ticket Pricing System with Machine Learning',
    description: 'Developed a dynamic pricing system for online movie ticket booking using a hybrid ML model. The system leverages data clustering + regression techniques to predict demand and optimize ticket pricing. Implemented and compared multiple regression models (Linear, Random Forest, Gradient Boosting, Neural Networks), with Random Forest achieving the best accuracy. This approach enhances customer satisfaction while maximizing theater revenue.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning'],
    demoUrl: 'https://drive.google.com/file/d/1ef79VULyZozdv8IvUeIYG9ivcAAsjT7v/view?usp=drive_link',
    githubUrl: 'https://github.com/surajkaki/Movie-Ticket-Pricing-System'
  }, {
    title: 'Wireless Sensor Network Localization',
    description: 'Implemented a localization algorithm for Wireless Sensor Networks using RSS, ToA, and AoA techniques with multilateration. Improved accuracy and reliability of sensor positioning for networking applications.',
    technologies: ['Wireless Sensor Networks', 'RSS', 'ToA', 'AoA', 'Multilateration', 'Simulation'],
    demoUrl: 'https://drive.google.com/drive/folders/1tkVZSO5OfrN1UX6OGQTe0e-aAhI9jQIV?usp=drive_link',
    githubUrl: 'https://github.com/surajkaki/Localization-in-WSN'
  }, {
    title: 'Voice Controlled Humanoid Robot',
    description: 'Developed a voice-controlled humanoid robot using Arduino UNO, Bluetooth, and an Android app built with MIT App Inventor. Enabled execution of commands via Natural Language Processing.',
    technologies: ['Arduino UNO', 'Bluetooth Module', 'MIT App Inventor', 'NLP', 'Robotics'],
    demoUrl: 'https://drive.google.com/file/d/1P6bjpN5KKl9X5kbqLUo_tAVqPsAaa8hP/view?usp=drive_link',
    githubUrl: 'https://github.com/surajkaki/Voice-Controlled-Humanoid-robot'
  }, {
    title: 'Drowsiness and Alcohol Detection',
    description: 'Built a safety system using Machine Learning + Arduino + GSM to detect driver drowsiness or alcohol influence. When triggered, the system sends real-time alerts to prevent accidents.',
    technologies: ['Machine Learning', 'Arduino', 'GSM Module', 'Sensors', 'Embedded Systems'],
    demoUrl: '#',
    githubUrl: '#'
  }];
  const techStack = {
    languages: ['Python', 'SQL'],
    frameworks: ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn'],
    tools: ['Google Colab', 'Jupyter', 'Git', 'VS Code', 'Streamlit'],
    libraries: ['Pandas', 'NumPy', 'Matplotlib', 'OpenCV', 'Hugging Face'],
    cloud: ['Docker', 'AWS']
  };
  const certifications = [{
    title: 'The Complete SQL Bootcamp: Go from Zero to Hero',
    authority: 'Udemy',
    year: '2025',
    url: 'https://drive.google.com/file/d/1FgC9492ciAEPhtyEkwjM6a2c4rtRZgqF/view?usp=drive_link'
  }, {
    title: 'NPTEL DATABASE Certification',
    authority: 'NPTEL',
    year: '2024',
    url: 'https://drive.google.com/file/d/1waLVrFdY5NdcU0BLbxl5KJHY04bfXeX_/view?usp=drive_link'
  }, {
    title: 'Technology Job Simulation',
    authority: 'Deloitte',
    year: '2025',
    url: 'https://drive.google.com/file/d/1xuzue0XrwhI9-r45639VpwCK0yQ4mM-e/view?usp=drive_link'
  }, {
    title: 'SQL_Advanced Hackerrank',
    authority: 'HackerRank',
    year: '2025',
    url: 'https://drive.google.com/file/d/1p1QQdr7_tW1gxYgILcRDtvGuHEfZXgyA/view?usp=drive_link'
  }];
  // timeline removed - replaced by Learning Journey Stats
  return <div className="min-h-screen bg-background text-foreground relative">
            <NeuralNetworkBackground />
            
      {/* Navigation */}
  <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-orbitron text-xl font-bold text-primary glow neon-accent">
              <TypingEffect text="&gt; K.SAI_SURAJ.EXE" speed={100} showCursor={false} />
            </div>
            <div className="hidden md:flex space-x-6 font-mono">
              {['HOME', 'ABOUT', 'PROJECTS', 'TECH', 'CONTACT'].map(item => <button key={item} onClick={() => setActiveSection(item.toLowerCase())} className="text-foreground hover:text-primary transition-colors relative group">
                  &gt; {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </button>)}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
  <section id="home" className="section min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 opacity-60 bg-[radial-gradient(1200px_600px_at_80%_-10%,rgba(59,130,246,0.08),transparent),radial-gradient(1000px_500px_at_10%_110%,rgba(16,185,129,0.08),transparent)]"></div>
          <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-primary/20 blur-3xl mix-blend-screen animate-float"></div>
          <div className="absolute -bottom-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-accent/20 blur-3xl mix-blend-screen animate-glow-pulse"></div>
        </div>
                <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="space-y-2">
              <p className="font-mono text-primary text-lg">
                <TypingEffect text="$ whoami" speed={80} showCursor={false} />
              </p>
              <h1 className="text-[48px] lg:text-[88px] font-extrabold tracking-tight uppercase font-orbitron leading-tight tracking-tight-orbit neon-accent">
                <TypingEffect text="K. SAI SURAJ" speed={100} className="block text-6xl lg:text-[88px]" showCursor={false} />
              </h1>
              <div className="text-lg lg:text-xl text-secondary">
                <TypingEffect text="AI/ML Enthusiast | Future-Focused Technologist | Deep Learning Explorer" speed={60} showCursor={false} />
              </div>
            </div>
            <div className="border-l-4 border-primary/50 pl-4">
              <p className="text-muted-foreground text-lg leading-relaxed italic">
                "I build intelligent systems that learn, adapt, and scale to solve real-world problems."
              </p>
            </div>
            <div className="flex gap-4">
              <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="bg-primary text-primary-foreground hover:bg-primary-glow glow font-mono">
                <ExternalLink className="w-4 h-4 mr-2" />
                EXPLORE_MY_WORK
              </Button>
              <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary/10 font-mono">
                <Download className="w-4 h-4 mr-2" />
                DOWNLOAD_CV
              </Button>
            </div>
          </div>
          <div className={`relative ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="relative mx-auto rounded-lg overflow-hidden glow" style={{ width: '320px', aspectRatio: '2 / 3' }}>
              <img
                src={heroPortrait}
                alt="K. Sai Suraj - AI/ML Enthusiast"
                className="w-full h-full object-cover object-center animate-zoom-pulse"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-20 animate-glow-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-mono text-center mb-12 text-primary">
            <span className="text-secondary">&gt;</span> ABOUT_ME.initialize()
          </h2>
          <div className="space-y-6">
            <HolographicCard className="w-full">
                <h3 className="text-xl font-bold font-mono text-primary mb-4">&gt; Profile.summary</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I’m <span className="text-primary font-bold">K. Sai Suraj</span>, an AI and Machine Learning enthusiast with a keen focus on end-to-end intelligent automation—from data pipelines and preprocessing to model development, deployment, and optimization. I specialize in leveraging deep learning, neural networks, and advanced AI techniques to build systems that not only learn and adapt but also automate processes across both the data and ML workflows. With a strong foundation in theory and a hands-on mindset, I thrive on applying state-of-the-art machine intelligence to real-world challenges, creating scalable, future-ready solutions that bridge data engineering, AI, and ML seamlessly.
                </p>
            </HolographicCard>

            <div className="space-y-4">
              <h4 className="font-mono text-secondary font-bold">&gt; Identity.badges</h4>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-3">
                  <Badge text="Data Wrangler" glowColor="primary" />
                  <Badge text="Neural Network Guru" glowColor="secondary" />
                  <Badge text="Cloud ML Practitioner" glowColor="accent" />
                  <Badge text="Deep Learning Explorer" glowColor="primary" />
                  <Badge text="Open Source Contributor" glowColor="secondary" />
                </div>
                <div className="flex flex-wrap gap-3">
                  <Badge text="Tech Optimist" glowColor="accent" />
                  <Badge text="Neural Network Architect" glowColor="primary" />
                  <Badge text="Data Science Enthusiast" glowColor="secondary" />
                  <Badge text="Computer Vision Explorer" glowColor="accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-mono text-center mb-4 text-primary">
            <span className="text-secondary">&gt;</span> AI_EXPLORATIONS.showcase()
          </h2>
          <p className="text-center text-muted-foreground font-mono mb-12 max-w-2xl mx-auto">
            Deep learning journeys that showcase applied machine learning, neural networks, and intelligent system development.
          </p>
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((project, index) => <div key={project.title} className={`animate-fade-in-up`} style={{
            animationDelay: `${index * 200}ms`
          }}>
                <ProjectCard {...project} />
              </div>)}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="py-20 px-6 bg-muted/5">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-mono text-center mb-12 text-primary">
            <span className="text-accent">&gt;</span> MY_ML_ARSENAL.display()
          </h2>
          
          <div className="space-y-12">
            {Object.entries(techStack).map(([category, items]) => <div key={category}>
                <h3 className="text-xl font-mono font-bold text-secondary mb-6 capitalize">
                  &gt; {category.replace(/([A-Z])/g, '_$1').toLowerCase()}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {items.map(item => <TechIcon key={item} name={item} category={category} />)}
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Skills Progress Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-mono text-center mb-12 text-primary">
            <span className="text-secondary">&gt;</span> SKILL_LEVELS.analyze()
          </h2>
          <div className="max-w-3xl mx-auto">
            <HolographicCard glowColor="accent">
              <h3 className="text-xl font-bold font-mono text-accent mb-6">&gt; Proficiency.metrics</h3>
              <div className="space-y-4">
                {skills.map((skill, index) => <SkillBar key={skill.name} skill={skill.name} percentage={skill.level} color={skill.color} delay={index * 200} />)}
              </div>
            </HolographicCard>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-6 bg-muted/5">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-mono text-center mb-12 text-primary">
            <span className="text-accent">&gt;</span> CERTIFICATIONS.verify()
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
            {certifications.map((cert, index) => (
              <a key={cert.title} href={cert.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                <HolographicCard className="group cursor-pointer h-full flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <span className="text-accent font-mono text-sm">{cert.year}</span>
                  </div>
                  <h4 className="font-mono font-bold text-primary group-hover:text-primary-glow transition-colors mb-2">
                    {cert.title}
                  </h4>
                  <p className="text-secondary text-sm font-mono mt-auto">{cert.authority}</p>
                </HolographicCard>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Journey Stats */}
      <section className="py-20 px-6 bg-muted/5">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-mono text-center mb-8 text-primary">
            <span className="text-secondary">&gt;</span> LEARNING_JOURNEY.track()
          </h2>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 items-stretch">
            <HolographicCard className="text-center py-8">
              <div className="text-4xl md:text-5xl font-extrabold neon-accent">4+</div>
              <div className="mt-3 text-sm text-muted-foreground">Certifications</div>
            </HolographicCard>
            <HolographicCard className="text-center py-8">
              <div className="text-4xl md:text-5xl font-extrabold text-indigo-400" style={{ textShadow: '0 0 14px rgba(99,102,241,0.18)' }}>200+</div>
              <div className="mt-3 text-sm text-muted-foreground">Hours Studied</div>
            </HolographicCard>
            <HolographicCard className="text-center py-8">
              <div className="text-4xl md:text-5xl font-extrabold text-pink-400" style={{ textShadow: '0 0 14px rgba(236,72,153,0.16)' }}>15+</div>
              <div className="mt-3 text-sm text-muted-foreground">Courses Completed</div>
            </HolographicCard>
            <HolographicCard className="text-center py-8">
              <div className="text-4xl md:text-5xl font-extrabold neon-accent">∞</div>
              <div className="mt-3 text-sm text-muted-foreground">Learning Continues</div>
            </HolographicCard>
          </div>
        </div>
      </section>

      {/* Resume Download Section */}
      <section className="py-20 px-6 bg-muted/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold font-mono mb-6 text-primary">
            <span className="text-accent">&gt;</span> RESUME.download()
          </h2>
          <div className="max-w-md mx-auto">
            <HolographicCard glowColor="accent">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-accent/20 flex items-center justify-center">
                  <Download className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-mono font-bold text-accent">Download My Resume</h3>
                <p className="text-muted-foreground text-sm">
                  Updated for 2025. Includes academic background, skills, and projects.
                </p>
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent-glow glow-accent font-mono">
                  <a href="/Sai%20Suraj%20Resume.pdf" download="Sai_Suraj_Resume.pdf">
                    <Download className="w-4 h-4 mr-2" />
                    DOWNLOAD_CV.PDF
                  </a>
                </Button>
              </div>
            </HolographicCard>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold font-mono text-center mb-12 text-primary">
            <span className="text-accent">&gt;</span> CONTACT.connect()
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <HolographicCard glowColor="secondary">
              <h3 className="text-xl font-bold font-mono text-secondary mb-6">&gt; Get.inTouch()</h3>
              <div className="space-y-4 font-mono">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">email:</span>
                  <span className="text-secondary">surajkaki7@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-primary">$</span>
                  <span className="text-muted-foreground">location:</span>
                  <span className="text-accent">India</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-primary">$</span>
                  <span className="text-muted-foreground">status:</span>
                  <span className="text-secondary animate-pulse">Open to opportunities</span>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="font-mono text-primary font-bold mb-4">&gt; Social.links</h4>
                <div className="flex space-x-4">
                  <a href="https://github.com/surajkaki" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all group">
                    <Github className="w-5 h-5 text-primary group-hover:text-primary-glow" />
                  </a>
                  <a href="http://www.linkedin.com/in/saisurajkaki" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border border-secondary/30 hover:border-secondary hover:bg-secondary/10 transition-all group">
                    <Linkedin className="w-5 h-5 text-secondary group-hover:text-secondary-glow" />
                  </a>
                  <a href="mailto:surajkaki7@gmail.com" className="p-3 rounded-full border border-accent/30 hover:border-accent hover:bg-accent/10 transition-all group">
                    <Mail className="w-5 h-5 text-accent group-hover:text-accent-glow" />
                  </a>
                </div>
              </div>
            </HolographicCard>
            
            <HolographicCard>
              <h3 className="text-xl font-bold font-mono text-primary mb-6">&gt; Message.send()</h3>
              <form className="space-y-4">
                <Input placeholder="Your Full Name" className="bg-background/50 border-primary/30 focus:border-primary font-mono" />
                <Input placeholder="your.email@domain.com" type="email" className="bg-background/50 border-primary/30 focus:border-primary font-mono" />
                <Textarea placeholder="Enter your message here..." rows={4} className="bg-background/50 border-primary/30 focus:border-primary font-mono resize-none" />
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary-glow glow font-mono">
                  EXECUTE_SEND()
                </Button>
              </form>
            </HolographicCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-primary/20 bg-muted/5">
        <div className="container mx-auto text-center">
          <p className="font-mono text-muted-foreground">
            © 2025 K. Sai Suraj | <span className="text-primary">Built with React & AI Passion</span>
          </p>
          <p className="font-mono text-xs text-muted-foreground/60 mt-2">
            "The future belongs to those who learn, adapt, and innovate with AI"
          </p>
        </div>
      </footer>
    </div>;
};
export default Index;