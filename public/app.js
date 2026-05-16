const renderSkills = (skills) => {
  const skillsList = document.getElementById('skills-list');
  skillsList.innerHTML = skills.map(skill => {
    return `
      <article class="card">
        <h3>${skill.name}</h3>
        <p class="skill-level">${skill.level}</p>
      </article>`;
  }).join('');
};

const renderProjects = (projects) => {
  const projectsList = document.getElementById('projects-list');
  projectsList.innerHTML = projects.map(project => {
    const techTags = project.techStack.map(tech => `<span>${tech}</span>`).join('');
    return `
      <article class="project-card">
        <img src="${project.imageUrl}" alt="${project.title}" />
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-list">${techTags}</div>
        <a class="btn" href="${project.projectUrl}" target="_blank" rel="noreferrer">View Project</a>
      </article>`;
  }).join('');
};

const fetchData = async () => {
  try {
    const [skillsRes, projectsRes] = await Promise.all([
      fetch('/api/skills'),
      fetch('/api/projects')
    ]);

    if (!skillsRes.ok || !projectsRes.ok) {
      throw new Error('Unable to load data');
    }

    const skills = await skillsRes.json();
    const projects = await projectsRes.json();

    renderSkills(skills);
    renderProjects(projects);
  } catch (error) {
    console.error(error);
    document.getElementById('skills-list').innerHTML = '<p>Unable to load skills.</p>';
    document.getElementById('projects-list').innerHTML = '<p>Unable to load projects.</p>';
  }
};

fetchData();
