import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getPortfolioData, updatePortfolioData, uploadImage } from "@/lib/portfolio-actions";
import { toast } from "sonner";
import { 
  Plus, Trash2, Edit2, LogOut, ArrowLeft, Upload, 
  Award, Briefcase, ExternalLink, X, Check, Eye, HelpCircle, Loader2
} from "lucide-react";
import type { Project } from "@/lib/portfolio";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

const convertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

const ACCENTS = [
  { name: "Indigo & Fuchsia", value: "from-indigo-500 to-fuchsia-500" },
  { name: "Rose & Orange", value: "from-rose-500 to-orange-500" },
  { name: "Amber & Red", value: "from-amber-500 to-red-500" },
  { name: "Emerald & Teal", value: "from-emerald-500 to-teal-500" },
  { name: "Sky & Indigo", value: "from-sky-500 to-indigo-500" },
  { name: "Blue & Sky", value: "from-blue-500 to-sky-500" },
  { name: "Violet & Purple", value: "from-violet-500 to-purple-500" },
  { name: "Fuchsia & Pink", value: "from-fuchsia-500 to-pink-500" },
  { name: "Cyan & Blue", value: "from-cyan-500 to-blue-500" },
];

function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"projects" | "certificates">("projects");
  
  // Modals / Form states
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project> | null>(null);
  
  const [showCertForm, setShowCertForm] = useState(false);
  const [currentCert, setCurrentCert] = useState<any | null>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Authentication check
  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getPortfolioData();
      const cached = localStorage.getItem("portfolio_custom_db");
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          setProjects(parsed.projects || data.projects || []);
          setCertificates(parsed.certificates || data.certificates || []);
          return;
        } catch (_) {}
      }
      setProjects(data.projects || []);
      setCertificates(data.certificates || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load portfolio data");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin_ayushi@gmail.com" && password === "password") {
      setIsAuthenticated(true);
      localStorage.setItem("admin_auth", "true");
      toast.success("Successfully authenticated as Admin");
    } else {
      toast.error("Invalid email or password");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("admin_auth");
    toast.success("Logged out");
  };

  const syncDatabase = async (updatedProjects: Project[], updatedCerts: any[]) => {
    setIsSaving(true);
    try {
      const success = await updatePortfolioData({
        data: {
          projects: updatedProjects,
          certificates: updatedCerts
        }
      });
      if (success) {
        localStorage.setItem("portfolio_custom_db", JSON.stringify({ projects: updatedProjects, certificates: updatedCerts }));
        toast.success("Database synchronized successfully");
        setProjects(updatedProjects);
        setCertificates(updatedCerts);
      } else {
        toast.error("Server failed to save database updates: Empty response");
      }
    } catch (err: any) {
      console.error(err);
      const errMsg = err?.message || String(err);
      toast.error(`Failed to save database: ${errMsg}`);
    } finally {
      setIsSaving(false);
    }
  };

  // Image Upload helper
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, folder: "projects" | "certificates") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const base64 = await convertToBase64(file);
      // Clean filename: lowercase, replace spaces with underscores, retain extension
      const ext = file.name.split(".").pop();
      const baseName = file.name
        .substring(0, file.name.lastIndexOf("."))
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "_");
      const filename = `${baseName}_${Date.now()}.${ext}`;

      const res = await uploadImage({
        data: { base64Data: base64, filename, folder }
      });
      
      if (folder === "projects") {
        setCurrentProject((prev: any) => prev ? { ...prev, image: res.path } : null);
      } else {
        setCurrentCert((prev: any) => prev ? { ...prev, image: res.path } : null);
      }
      toast.success("Image uploaded successfully");
    } catch (err) {
      console.error(err);
      toast.error("Image upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  // Project CRUD Actions
  const handleAddProjectClick = () => {
    setCurrentProject({
      title: "",
      slug: "",
      short: "",
      full: "",
      features: [],
      tech: [],
      repo: "https://github.com/Ayushipatel20",
      demo: "",
      category: "AI/ML",
      accent: ACCENTS[0].value,
      image: ""
    });
    setShowProjectForm(true);
  };

  const handleEditProjectClick = (p: Project) => {
    setCurrentProject({ ...p });
    setShowProjectForm(true);
  };

  const handleDeleteProject = (slug: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const updated = projects.filter(p => p.slug !== slug);
      syncDatabase(updated, certificates);
    }
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProject?.title || !currentProject?.short || !currentProject?.full) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // Generate slug from title if not set
    const slug = currentProject.slug || currentProject.title.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
    const formattedProject: Project = {
      title: currentProject.title,
      slug,
      short: currentProject.short,
      full: currentProject.full,
      features: Array.isArray(currentProject.features) 
        ? currentProject.features 
        : typeof currentProject.features === "string" 
          ? (currentProject.features as string).split(",").map(f => f.trim()).filter(Boolean)
          : [],
      tech: Array.isArray(currentProject.tech)
        ? currentProject.tech
        : typeof currentProject.tech === "string"
          ? (currentProject.tech as string).split(",").map(t => t.trim()).filter(Boolean)
          : [],
      repo: currentProject.repo || "https://github.com/Ayushipatel20",
      demo: currentProject.demo,
      category: (currentProject.category as any) || "AI/ML",
      accent: currentProject.accent || ACCENTS[0].value,
      image: currentProject.image
    };

    let updatedProjects: Project[];
    const isEditing = projects.some(p => p.slug === formattedProject.slug || p.title.toLowerCase() === formattedProject.title.toLowerCase());

    if (isEditing) {
      updatedProjects = projects.map(p => 
        p.slug === formattedProject.slug || p.title.toLowerCase() === formattedProject.title.toLowerCase() 
          ? formattedProject 
          : p
      );
    } else {
      updatedProjects = [...projects, formattedProject];
    }

    syncDatabase(updatedProjects, certificates);
    setShowProjectForm(false);
    setCurrentProject(null);
  };

  // Certificate CRUD Actions
  const handleAddCertClick = () => {
    setCurrentCert({
      title: "",
      issuer: "",
      year: new Date().getFullYear().toString(),
      category: "AI",
      result: "",
      image: ""
    });
    setShowCertForm(true);
  };

  const handleEditCertClick = (c: any) => {
    setCurrentCert({ ...c });
    setShowCertForm(true);
  };

  const handleDeleteCert = (title: string) => {
    if (confirm("Are you sure you want to delete this certificate?")) {
      const updated = certificates.filter(c => c.title !== title);
      syncDatabase(projects, updated);
    }
  };

  const handleSaveCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCert?.title || !currentCert?.issuer || !currentCert?.year) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const formattedCert = {
      title: currentCert.title,
      issuer: currentCert.issuer,
      year: currentCert.year,
      category: currentCert.category || "AI",
      result: currentCert.result || undefined,
      image: currentCert.image || undefined
    };

    let updatedCerts: any[];
    const isEditing = certificates.some(c => c.title === formattedCert.title);

    if (isEditing) {
      updatedCerts = certificates.map(c => c.title === formattedCert.title ? formattedCert : c);
    } else {
      updatedCerts = [...certificates, formattedCert];
    }

    syncDatabase(projects, updatedCerts);
    setShowCertForm(false);
    setCurrentCert(null);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
        <Loader2 className="h-10 w-10 animate-spin text-brand" />
        <p className="mt-4 text-sm text-muted-foreground">Loading admin dashboard...</p>
      </div>
    );
  }

  // --- LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center p-4">
        {/* Glowing radial backgrounds */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute top-1/4 left-1/4 h-[400px] w-[400px] rounded-full blur-3xl opacity-20"
            style={{ background: "radial-gradient(circle, oklch(0.72 0.18 265 / 0.5), transparent 60%)" }} />
          <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full blur-3xl opacity-20"
            style={{ background: "radial-gradient(circle, oklch(0.78 0.15 200 / 0.5), transparent 60%)" }} />
        </div>

        <div className="glass w-full max-w-md rounded-3xl p-6 sm:p-8 border border-border shadow-2xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <Link to="/" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-4">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
            </Link>
            <div className="grid h-12 w-12 place-items-center rounded-2xl text-xl font-bold text-white mb-3"
              style={{ background: "var(--gradient-brand)" }}>AP</div>
            <h1 className="text-2xl font-bold tracking-tight">Admin Portal</h1>
            <p className="text-sm text-muted-foreground mt-1">Authenticate to manage your projects & certificates</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Email Address</label>
              <input 
                type="email" 
                required
                placeholder="admin_ayushi@gmail.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-border bg-card/40 px-4 py-3 text-base sm:text-sm text-foreground outline-none focus:border-brand/40"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Password</label>
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-border bg-card/40 px-4 py-3 text-base sm:text-sm text-foreground outline-none focus:border-brand/40"
              />
            </div>
            <button 
              type="submit"
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-foreground py-3 text-sm font-medium text-background hover:opacity-90 transition shadow-lg"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- DASHBOARD ---
  return (
    <div className="relative min-h-screen pb-20">
      {/* Background patterns */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.18 265 / 0.5), transparent 60%)" }} />
        <div className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, oklch(0.78 0.15 200 / 0.5), transparent 60%)" }} />
      </div>

      {/* Top Header */}
      <header className="py-4 border-b border-border bg-background/55 backdrop-blur-md sticky top-0 z-40">
        <div className="mx-auto max-w-6xl px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-white"
              style={{ background: "var(--gradient-brand)" }}>AP</Link>
            <div>
              <span className="font-semibold text-sm">Ayushi Patel</span>
              <span className="hidden sm:inline-block text-[10px] bg-brand/10 border border-brand/20 text-brand px-2 py-0.5 rounded-full ml-2">Admin Dashboard</span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/" className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/50 px-3 sm:px-4 py-1.5 text-xs font-medium hover:bg-accent transition">
              <Eye className="h-3.5 w-3.5" /> <span className="hidden sm:inline">View Site</span>
            </Link>
            <button onClick={handleLogout} className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 border border-red-500/20 px-3 sm:px-4 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/20 transition">
              <LogOut className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-6xl px-4 mt-8">
        
        {/* Stat cards row */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4 mb-8">
          {[
            { label: "Total Projects", val: projects.length, icon: Briefcase },
            { label: "Total Certificates", val: certificates.length, icon: Award },
            { label: "Database State", val: isSaving ? "Saving..." : "Synced", icon: Check, class: isSaving ? "text-amber-400" : "text-emerald-400" },
            { label: "Host Platform", val: "TanStack Start", icon: HelpCircle }
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-3.5 sm:p-4 border border-border/80 flex items-center gap-3 sm:gap-4">
              <div className="p-2.5 rounded-xl bg-card border border-border/60 shrink-0">
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <div className={`text-base sm:text-xl font-bold tracking-tight truncate ${stat.class || ""}`}>{stat.val}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold truncate">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tab triggers & Action Button */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-4">
          <div className="flex gap-2">
            {[
              { id: "projects", label: "Projects List" },
              { id: "certificates", label: "Certificates List" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-full px-5 py-2 text-xs font-semibold border transition ${activeTab === tab.id ? "border-brand bg-brand/10 text-brand" : "border-border bg-card/45 text-muted-foreground hover:bg-accent hover:text-foreground"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-auto">
            {activeTab === "projects" ? (
              <button onClick={handleAddProjectClick} className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background hover:opacity-90 shadow-md">
                <Plus className="h-4 w-4" /> Add Project
              </button>
            ) : (
              <button onClick={handleAddCertClick} className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background hover:opacity-90 shadow-md">
                <Plus className="h-4 w-4" /> Add Certificate
              </button>
            )}
          </div>
        </div>

        {/* --- PROJECTS TAB --- */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            {/* Desktop Table View */}
            <div className="hidden md:block glass rounded-3xl overflow-hidden border border-border/80 shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-card/65 border-b border-border/80 text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      <th className="px-6 py-4">Image</th>
                      <th className="px-6 py-4">Title</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Tech Stack</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 text-sm">
                    {projects.map((p) => (
                      <tr key={p.slug} className="hover:bg-card/25 transition">
                        <td className="px-6 py-4">
                          {p.image ? (
                            <img src={p.image} alt={p.title} className="h-10 w-16 object-cover rounded-lg border border-border bg-background" />
                          ) : (
                            <div className={`h-10 w-16 rounded-lg border border-border bg-gradient-to-br ${p.accent} flex items-center justify-center text-[10px] font-bold text-white`}>
                              {p.title.split(" ").map(w=>w[0]).slice(0,2).join("")}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 font-semibold">{p.title}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-0.5 rounded-full border border-border bg-card/60 text-xs text-muted-foreground">
                            {p.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 max-w-xs truncate text-muted-foreground text-xs">
                          {p.tech.join(", ")}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEditProjectClick(p)} className="p-2 hover:bg-accent rounded-lg border border-border/40 text-muted-foreground hover:text-foreground transition">
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button onClick={() => handleDeleteProject(p.slug)} className="p-2 hover:bg-red-500/10 hover:text-red-400 border border-transparent hover:border-red-500/20 rounded-lg text-muted-foreground transition">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {projects.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                          No projects found. Click "Add Project" to add your first project.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card List View */}
            <div className="grid gap-4 md:hidden">
              {projects.map((p) => (
                <div key={p.slug} className="glass rounded-2xl p-4 border border-border/80 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    {p.image ? (
                      <img src={p.image} alt={p.title} className="h-12 w-20 object-cover rounded-lg border border-border bg-background shrink-0" />
                    ) : (
                      <div className={`h-12 w-20 rounded-lg border border-border bg-gradient-to-br ${p.accent} flex items-center justify-center text-xs font-bold text-white shrink-0`}>
                        {p.title.split(" ").map(w=>w[0]).slice(0,2).join("")}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">{p.title}</h3>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full border border-border bg-card/60 text-[10px] text-muted-foreground">
                        {p.category}
                      </span>
                    </div>
                  </div>
                  
                  {p.tech.length > 0 && (
                    <div className="text-xs text-muted-foreground flex flex-wrap gap-1">
                      {p.tech.map(t => (
                        <span key={t} className="px-1.5 py-0.5 rounded border border-border/40 bg-card/30 text-[9px]">{t}</span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex justify-end gap-2 border-t border-border/40 pt-3">
                    <button onClick={() => handleEditProjectClick(p)} className="flex items-center gap-1 px-3 py-1.5 hover:bg-accent rounded-lg border border-border/40 text-xs text-muted-foreground hover:text-foreground transition">
                      <Edit2 className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button onClick={() => handleDeleteProject(p.slug)} className="flex items-center gap-1 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400 hover:bg-red-500/20 transition">
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && (
                <div className="glass rounded-2xl p-8 text-center text-xs text-muted-foreground border border-border/80">
                  No projects found. Click "Add Project" to add your first project.
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- CERTIFICATES TAB --- */}
        {activeTab === "certificates" && (
          <div className="space-y-4">
            {/* Desktop Table View */}
            <div className="hidden md:block glass rounded-3xl overflow-hidden border border-border/80 shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-card/65 border-b border-border/80 text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      <th className="px-6 py-4">Preview</th>
                      <th className="px-6 py-4">Title</th>
                      <th className="px-6 py-4">Issuer</th>
                      <th className="px-6 py-4">Year</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 text-sm">
                    {certificates.map((c, i) => (
                      <tr key={i} className="hover:bg-card/25 transition">
                        <td className="px-6 py-4">
                          {c.image ? (
                            <img src={c.image} alt={c.title} className="h-10 w-10 object-cover rounded-lg border border-border bg-background" />
                          ) : (
                            <div className="h-10 w-10 rounded-lg border border-border bg-card flex items-center justify-center">
                              <Award className="h-5 w-5 text-muted-foreground" />
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 font-semibold">{c.title}</td>
                        <td className="px-6 py-4 text-muted-foreground">{c.issuer}</td>
                        <td className="px-6 py-4 text-xs font-semibold">{c.year}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-0.5 rounded-full border border-border bg-card/60 text-xs text-muted-foreground">
                            {c.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEditCertClick(c)} className="p-2 hover:bg-accent rounded-lg border border-border/40 text-muted-foreground hover:text-foreground transition">
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button onClick={() => handleDeleteCert(c.title)} className="p-2 hover:bg-red-500/10 hover:text-red-400 border border-transparent hover:border-red-500/20 rounded-lg text-muted-foreground transition">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {certificates.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                          No certificates found. Click "Add Certificate" to add one.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card List View */}
            <div className="grid gap-4 md:hidden">
              {certificates.map((c, i) => (
                <div key={i} className="glass rounded-2xl p-4 border border-border/80 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    {c.image ? (
                      <img src={c.image} alt={c.title} className="h-12 w-12 object-cover rounded-lg border border-border bg-background shrink-0" />
                    ) : (
                      <div className="h-12 w-12 rounded-lg border border-border bg-card flex items-center justify-center shrink-0">
                        <Award className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">{c.title}</h3>
                      <p className="text-xs text-muted-foreground truncate">{c.issuer} • {c.year}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-border/40 pt-3">
                    <span className="px-2 py-0.5 rounded-full border border-border bg-card/60 text-[10px] text-muted-foreground">
                      {c.category}
                    </span>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditCertClick(c)} className="flex items-center gap-1 px-3 py-1.5 hover:bg-accent rounded-lg border border-border/40 text-xs text-muted-foreground hover:text-foreground transition">
                        <Edit2 className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button onClick={() => handleDeleteCert(c.title)} className="flex items-center gap-1 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400 hover:bg-red-500/20 transition">
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {certificates.length === 0 && (
                <div className="glass rounded-2xl p-8 text-center text-xs text-muted-foreground border border-border/80">
                  No certificates found. Click "Add Certificate" to add one.
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* --- PROJECT FORM MODAL --- */}
      {showProjectForm && currentProject && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setShowProjectForm(false)} />
          <div className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8 border border-border shadow-2xl">
            <button onClick={() => setShowProjectForm(false)} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-border hover:bg-accent z-10 bg-background/55">
              <X className="h-4 w-4" />
            </button>
            
            <h2 className="text-xl font-bold tracking-tight mb-6">
              {projects.some(p => p.slug === currentProject.slug) ? "Edit Project Details" : "Create New Project"}
            </h2>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Project Title *</label>
                  <input required type="text" value={currentProject.title || ""} 
                    onChange={e => setCurrentProject(p => ({ ...p, title: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Slug (auto-generates if empty)</label>
                  <input type="text" placeholder="e.g. machine-learning-chatbot" value={currentProject.slug || ""} 
                    onChange={e => setCurrentProject(p => ({ ...p, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") }))}
                    className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Category *</label>
                  <select value={currentProject.category || "AI/ML"} 
                    onChange={e => setCurrentProject(p => ({ ...p, category: e.target.value as any }))}
                    className="w-full rounded-xl border border-border bg-card/45 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/40 bg-black">
                    <option value="AI/ML">AI/ML</option>
                    <option value="Full Stack">Full Stack</option>
                    <option value="Web">Web</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Accent Gradient *</label>
                  <select value={currentProject.accent || ACCENTS[0].value} 
                    onChange={e => setCurrentProject(p => ({ ...p, accent: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card/45 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/40 bg-black">
                    {ACCENTS.map(acc => (
                      <option key={acc.value} value={acc.value}>{acc.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Short Subtitle (1 sentence) *</label>
                <input required type="text" placeholder="e.g. Personalized itineraries generated by LLM reasoning." value={currentProject.short || ""} 
                  onChange={e => setCurrentProject(p => ({ ...p, short: e.target.value }))}
                  className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Full Description *</label>
                <textarea required rows={4} placeholder="Describe the project, architecture, problem solved, etc..." value={currentProject.full || ""} 
                  onChange={e => setCurrentProject(p => ({ ...p, full: e.target.value }))}
                  className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40 resize-none" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Features (Comma separated)</label>
                  <input type="text" placeholder="e.g. Intent recognition, Context flow, Custom UI" 
                    value={Array.isArray(currentProject.features) ? currentProject.features.join(", ") : currentProject.features || ""} 
                    onChange={e => setCurrentProject(p => ({ ...p, features: e.target.value as any }))}
                    className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Tech Stack (Comma separated)</label>
                  <input type="text" placeholder="e.g. React, Node.js, PyTorch, Flask" 
                    value={Array.isArray(currentProject.tech) ? currentProject.tech.join(", ") : currentProject.tech || ""} 
                    onChange={e => setCurrentProject(p => ({ ...p, tech: e.target.value as any }))}
                    className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">GitHub Repository Link</label>
                  <input type="url" value={currentProject.repo || ""} 
                    onChange={e => setCurrentProject(p => ({ ...p, repo: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Live Demo Link (optional)</label>
                  <input type="url" value={currentProject.demo || ""} 
                    onChange={e => setCurrentProject(p => ({ ...p, demo: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
                </div>
              </div>

              {/* Upload Image Section */}
              <div className="space-y-1 p-4 border border-border/50 bg-card/30 rounded-2xl">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold block mb-2">Project Image</label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex-1 w-full">
                    <input 
                      type="text" 
                      placeholder="e.g. /projects/my-chatbot.png"
                      value={currentProject.image || ""} 
                      onChange={e => setCurrentProject(p => ({ ...p, image: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs outline-none mb-2"
                    />
                    <label className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold cursor-pointer hover:bg-accent/80 transition">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingImage ? "Uploading Image..." : "Upload New File"}
                      <input 
                        type="file" 
                        accept="image/*" 
                        disabled={uploadingImage}
                        onChange={(e) => handleImageUpload(e, "projects")}
                        className="hidden" 
                      />
                    </label>
                  </div>
                  {currentProject.image && (
                    <div className="h-20 w-32 border border-border rounded-lg overflow-hidden bg-background">
                      <img src={currentProject.image} alt="Preview" className="h-full w-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setShowProjectForm(false)} className="rounded-full border border-border px-5 py-2 text-xs font-medium hover:bg-accent">
                  Cancel
                </button>
                <button type="submit" className="rounded-full bg-foreground px-6 py-2 text-xs font-semibold text-background hover:opacity-90 shadow-md">
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- CERTIFICATE FORM MODAL --- */}
      {showCertForm && currentCert && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setShowCertForm(false)} />
          <div className="glass relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-8 border border-border shadow-2xl">
            <button onClick={() => setShowCertForm(false)} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-border hover:bg-accent z-10 bg-background/55">
              <X className="h-4 w-4" />
            </button>
            
            <h2 className="text-xl font-bold tracking-tight mb-6">
              {certificates.some(c => c.title === currentCert.title) ? "Edit Certificate Details" : "Add New Certificate"}
            </h2>

            <form onSubmit={handleSaveCert} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Certificate Name *</label>
                <input required type="text" value={currentCert.title || ""} 
                  onChange={e => setCurrentCert((c: any) => ({ ...c, title: e.target.value }))}
                  className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Issuer / Organization *</label>
                <input required type="text" placeholder="e.g. IBM, Stanford, Forage" value={currentCert.issuer || ""} 
                  onChange={e => setCurrentCert((c: any) => ({ ...c, issuer: e.target.value }))}
                  className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Year *</label>
                  <input required type="text" placeholder="e.g. 2026" value={currentCert.year || ""} 
                    onChange={e => setCurrentCert((c: any) => ({ ...c, year: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Category *</label>
                  <select value={currentCert.category || "AI"} 
                    onChange={e => setCurrentCert((c: any) => ({ ...c, category: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card/45 px-3 py-2 text-sm text-foreground outline-none focus:border-brand/40 bg-black">
                    <option value="AI">Artificial Intelligence (AI)</option>
                    <option value="Technical">Technical Development</option>
                    <option value="Academic">Academic Foundation</option>
                    <option value="Workshop">Workshop / Event</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Result / Grade (optional)</label>
                <input type="text" placeholder="e.g. Grade A+, First Class, 95%" value={currentCert.result || ""} 
                  onChange={e => setCurrentCert((c: any) => ({ ...c, result: e.target.value }))}
                  className="w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-brand/40" />
              </div>

              {/* Upload Certificate Image Section */}
              <div className="space-y-1 p-4 border border-border/50 bg-card/30 rounded-2xl">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold block mb-2">Certificate Image / PDF Preview</label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex-1 w-full">
                    <input 
                      type="text" 
                      placeholder="e.g. /certificates/ai-cert.png"
                      value={currentCert.image || ""} 
                      onChange={e => setCurrentCert((c: any) => ({ ...c, image: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs outline-none mb-2"
                    />
                    <label className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold cursor-pointer hover:bg-accent/80 transition">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingImage ? "Uploading..." : "Upload New File"}
                      <input 
                        type="file" 
                        accept="image/*" 
                        disabled={uploadingImage}
                        onChange={(e) => handleImageUpload(e, "certificates")}
                        className="hidden" 
                      />
                    </label>
                  </div>
                  {currentCert.image && (
                    <div className="h-16 w-16 border border-border rounded-lg overflow-hidden bg-background">
                      <img src={currentCert.image} alt="Preview" className="h-full w-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setShowCertForm(false)} className="rounded-full border border-border px-5 py-2 text-xs font-medium hover:bg-accent">
                  Cancel
                </button>
                <button type="submit" className="rounded-full bg-foreground px-6 py-2 text-xs font-semibold text-background hover:opacity-90 shadow-md">
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
