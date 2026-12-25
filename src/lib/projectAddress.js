/** The address shown in a browser frame: the live demo's host, otherwise the GitHub path. */
export const projectAddress = (project) =>
  project.live ? new URL(project.live).host : (project.github || '').replace(/^https?:\/\//, '')
