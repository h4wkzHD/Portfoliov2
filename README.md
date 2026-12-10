# Portfolio — Dylan Hacquard

Portfolio personnel (FR / EN), même direction artistique et même stack que le site FERHAC,
avec la palette historique du portfolio (#0d1117, #161b22, accent #58a6ff).

- **Stack** : Next.js 16 (App Router, Cache Components, Turbopack), React 19, Tailwind CSS 4, TypeScript.
  Aucune librairie d'animation : CSS + canvas maison (anneau de particules qui se rassemble en bouclier,
  fond à halos qui suit le défilement, titres glissants, apparitions au scroll).
- **Langues** : anglais à la racine (`/`), français sous `/fr`.
- **Déploiement** : Vercel (Analytics et Speed Insights inclus), en-têtes de sécurité et CSP stricts dans `next.config.ts`.

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Textes FR / EN | `src/lib/content.ts` |
| Liens, e-mail, projets (tags, images, liens), outils par domaine | `src/lib/site.ts` |
| Photo | `public/images/dylan.jpg` |
| Images des projets | `public/images/` |
| CV | déposer `public/cv/dylan-hacquard-cv.pdf`, puis renseigner `cv` dans `src/lib/site.ts` (boutons masqués tant que `cv` vaut `null`) |
| Couleurs | `src/app/globals.css` (bloc `@theme`) |

## Développement

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```
