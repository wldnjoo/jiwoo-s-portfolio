const projectVisualGroup = document.querySelector('.project_visual_group');

if (projectVisualGroup?.childElementCount) {
  const images = Array.from(projectVisualGroup.children);

  while (projectVisualGroup.childElementCount < 4) {
    for (const image of images) {
      const copy = image.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      projectVisualGroup.append(copy);
    }
  }

  const repeatedGroup = projectVisualGroup.cloneNode(true);
  repeatedGroup.setAttribute('aria-hidden', 'true');
  projectVisualGroup.after(repeatedGroup);
  projectVisualGroup.parentElement.classList.add('on');
}
