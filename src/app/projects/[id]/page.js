import { projectsData } from "@/data/projects";
import { ArrowLeft, Calendar, Target, AlertCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

async function getReadme(repoName) {
  if (!repoName) return null;
  try {
    const res = await fetch(`https://api.github.com/repos/${repoName}/readme`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
      headers: {
        Accept: 'application/vnd.github.v3.raw',
        // 'User-Agent': 'Portfolio-App'
      }
    });
    if (!res.ok) return null;
    return await res.text();
  } catch (error) {
    console.error("Failed to fetch readme:", error);
    return null;
  }
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const readmeContent = await getReadme(project.repoName);

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-16 relative bg-transparent">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          
          <Link href="/#projects" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary font-bold transition-colors mb-8 group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech, idx) => (
                <span key={idx} className="px-3 py-1 text-xs font-bold rounded-md bg-primary/10 text-primary border border-primary/20">
                  {tech}
                </span>
              ))}
            </div>

            <h1 className="text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-6 leading-tight">
              {project.title}
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium">
              {project.shortDescription}
            </p>

            <div className="flex gap-4 mb-12">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full font-bold hover:bg-primary transition-colors shadow-lg"
              >
                <FaGithub size={20} />
                View Repository
              </a>
            </div>

            <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-16 border border-slate-200 shadow-xl bg-white">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Readme Section */}
            <div className="mt-16">
              <h2 className="flex items-center gap-2 text-2xl font-bold font-heading text-slate-900 border-b border-slate-200 pb-4 mb-8">
                <Target className="text-accent" /> Documentation (README)
              </h2>
              
              <div className="prose prose-slate prose-lg max-w-none prose-headings:font-heading prose-a:text-primary hover:prose-a:text-primary-hover prose-img:rounded-xl">
                {readmeContent ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {readmeContent}
                  </ReactMarkdown>
                ) : (
                  <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-slate-200 text-slate-500 shadow-sm">
                    <AlertCircle size={48} className="mb-4 text-slate-400" />
                    <p className="font-bold text-lg">Documentation could not be loaded from GitHub.</p>
                    <p className="text-sm mt-2">Please visit the repository directly to view the README.</p>
                  </div>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
