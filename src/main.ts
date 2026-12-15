import "./style.css";
import { projects } from "./utils/projects";

const projectsGrid = document.querySelector<HTMLDivElement>("#projects-grid");
const yearElement = document.querySelector<HTMLSpanElement>("#year");
const projectCountElement =
  document.querySelector<HTMLSpanElement>("#project-count");

if (!projectsGrid) {
  throw new Error("Projects container not found.");
}

const renderProjects = () => {
  projectsGrid.innerHTML = projects
    .map(
      (project, index) => `
        <article class="group flex h-full flex-col overflow-hidden border border-border/70 bg-card transition duration-300 hover:border-primary/50">

          <!-- Project Image -->
          <div class="relative aspect-[16/11] overflow-hidden bg-muted">
            <img
              src="${project.image}"
              alt="${project.title} website preview"
              class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />

            <div class="absolute inset-0 bg-neutral/10 transition duration-300 group-hover:bg-transparent"></div>

            ${
              project.type
                ? `
                  <span class="absolute left-4 top-4 border border-white/20 bg-neutral/80 px-3 py-1.5 font-mono text-[9px] tracking-widest text-secondary backdrop-blur-sm">
                    ${project.type}
                  </span>
                `
                : ""
            }

            <span class="absolute right-4 top-4 font-mono text-xs text-white/70">
              ${String(index + 1).padStart(2, "0")}
            </span>

            ${
              project.featured
                ? `
                  <span class="absolute bottom-4 left-4 bg-primary px-2.5 py-1 font-mono text-[9px] font-semibold tracking-widest text-neutral">
                    FEATURED
                  </span>
                `
                : ""
            }
          </div>

          <!-- Project Content -->
          <div class="flex flex-1 flex-col p-5 sm:p-6">

            <div class="mb-4 flex items-center gap-3">
              <span class="font-mono text-[9px] tracking-[0.15em] text-primary">
                SELECTED WORK
              </span>

              <span class="h-px flex-1 bg-border"></span>
            </div>

            <h3 class="text-xl font-semibold tracking-tight text-card-foreground transition duration-300 group-hover:text-primary">
              ${project.title}
            </h3>

            <p class="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
              ${project.description}
            </p>

            <!-- Project Action -->
            <div class="mt-7 border-t border-border pt-4">
              ${
                project.link
                  ? `
                    <a
                      href="${project.link}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="flex items-center justify-between text-xs font-semibold text-card-foreground transition hover:text-primary"
                    >
                      VIEW PROJECT

                      <span class="text-base text-primary transition-transform group-hover:translate-x-1">
                        ↗
                      </span>
                    </a>
                  `
                  : `
                    <span class="flex items-center justify-between text-xs font-medium text-muted-foreground">
                      PROJECT PREVIEW

                      <span class="font-mono text-[9px] tracking-wider">
                        COMING SOON
                      </span>
                    </span>
                  `
              }
            </div>
          </div>
        </article>
      `,
    )
    .join("");
};

renderProjects();

if (yearElement) {
  yearElement.textContent = new Date().getFullYear().toString();
}

if (projectCountElement) {
  projectCountElement.textContent = `${String(projects.length).padStart(2, "0")} PROJECTS / ${new Date().getFullYear()}`;
}
