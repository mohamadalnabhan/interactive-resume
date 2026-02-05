## Packages
(none needed)

## Notes
Uses existing shadcn/ui components already present in repo.
Theme toggling implemented via class on documentElement; respects prefers-color-scheme and reduced-motion.
API: POST /api/resume/contact expects JSON matching api.resume.contact.input; responses parsed via @shared/routes.
All interactive elements include data-testid attributes.
